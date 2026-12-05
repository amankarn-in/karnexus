import { describe, it, expect, vi, afterEach } from 'vitest';

vi.mock('../functions/api/_gmail-smtp', () => ({
  sendViaGmailSmtp: vi.fn(async () => {}),
}));

import worker, { type Env } from '../cloudflare-worker/worker';

afterEach(() => {
  vi.restoreAllMocks();
});

function createMockAssets(body = '<html><head><title>Base</title></head><body></body></html>', contentType = 'text/html; charset=utf-8') {
  return {
    fetch: vi.fn(async () =>
      new Response(body, {
        status: 200,
        headers: { 'Content-Type': contentType },
      })
    ),
  };
}

describe('Cloudflare Worker end-to-end API and Edge SEO tests', () => {
  it('serves /api/health with accurate runtime and integration detection', async () => {
    const req = new Request('https://karnexus.com/api/health');
    const env: Env = {
      ENVIRONMENT: 'staging',
      RESEND_API_KEY: 're_test_key',
      FROM_EMAIL: 'help@karnexus.com',
      NOTIFICATION_EMAIL: 'contact@karnexus.com',
      CRM_WEBHOOK_URL: 'https://crm.example.com/hook',
    };

    const res = await worker.fetch(req, env);
    expect(res.status).toBe(200);
    const data = (await res.json()) as Record<string, unknown>;
    expect(data.status).toBe('ok');
    expect(data.environment).toBe('staging');
    expect(data.provider).toBe('Resend API');
    expect(data.emailConfigured).toBe(true);
    expect(data.crmAdapterEnabled).toBe(true);
    expect(data.turnstileEnabled).toBe(false);
  });

  it('handles CORS preflight OPTIONS on /api/leads', async () => {
    const req = new Request('https://karnexus.com/api/leads', {
      method: 'OPTIONS',
      headers: { Origin: 'https://karnexus.com' },
    });
    const res = await worker.fetch(req, { ALLOWED_ORIGIN: 'https://karnexus.com' });
    expect(res.status).toBe(204);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://karnexus.com');
  });

  it('rejects oversize (>32 KB) and invalid /api/leads requests with 413 and 400', async () => {
    const oversizeReq = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'cf-connecting-ip': '198.51.100.11',
      },
      body: JSON.stringify({ description: 'a'.repeat(35_000) }),
    });
    const oversizeRes = await worker.fetch(oversizeReq, {});
    expect(oversizeRes.status).toBe(413);

    const invalidReq = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'cf-connecting-ip': '198.51.100.12',
      },
      body: JSON.stringify({
        name: 'Spam Bot',
        email: 'bot@example.com',
        company: 'Spam Ltd',
        country: 'US',
        service: 'ERP',
        description: 'Automated spam payload with honeypot filled.',
        honeypot: 'filled',
      }),
    });
    const invalidRes = await worker.fetch(invalidReq, {});
    expect(invalidRes.status).toBe(400);
  });

  it('returns 503 when no email provider secret is configured in Worker env', async () => {
    const req = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'cf-connecting-ip': '198.51.100.13',
      },
      body: JSON.stringify({
        name: 'Devon Park',
        email: 'devon@northstar.example',
        company: 'Northstar Logistics',
        country: 'Canada',
        service: 'System Integration',
        description: 'Need bi-directional carrier webhook sync into Odoo 18 Inventory.',
      }),
    });
    const res = await worker.fetch(req, {});
    expect(res.status).toBe(503);
    const body = (await res.json()) as { configured: boolean };
    expect(body.configured).toBe(false);
  });

  it('dispatches internal email, prospect acknowledgement, and HMAC-signed CRM webhook on valid /api/leads', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const target = String(input);
      if (target.includes('api.resend.com')) {
        return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
      }
      if (target.includes('crm.example.com')) {
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      }
      return new Response('Not Found', { status: 404 });
    });

    const req = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'cf-connecting-ip': '198.51.100.14',
      },
      body: JSON.stringify({
        name: 'Claire Dubois',
        email: 'claire@euro-industrial.example',
        company: 'Euro Industrial SAS',
        country: 'France',
        service: 'Enterprise Software / ERP',
        description: 'Planning a phased Odoo 18 + Stripe multi-currency accounting rollout.',
        sourcePage: '/regions/europe',
      }),
    });

    const res = await worker.fetch(req, {
      RESEND_API_KEY: 're_mock_secret',
      FROM_EMAIL: 'help@karnexus.com',
      NOTIFICATION_EMAIL: 'contact@karnexus.com',
      CRM_WEBHOOK_URL: 'https://crm.example.com/webhooks/karnexus',
      CRM_WEBHOOK_SECRET: 'hmac-secret-key',
    });

    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      success: boolean;
      provider: string;
      acknowledgementSent: boolean;
      crmDelivered: boolean;
    };
    expect(body.success).toBe(true);
    expect(body.provider).toBe('Resend');
    expect(body.acknowledgementSent).toBe(true);
    expect(body.crmDelivered).toBe(true);
    // 1 internal email + 1 prospect acknowledgement + 1 signed CRM webhook
    expect(fetchSpy).toHaveBeenCalledTimes(3);
  });

  it('rate limits repeated POSTs from the same client IP with HTTP 429 and Retry-After', async () => {
    const testIp = '198.51.100.99';
    for (let i = 0; i < 6; i++) {
      const req = new Request('https://karnexus.com/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': testIp,
        },
        body: JSON.stringify({ name: 'Incomplete' }),
      });
      const res = await worker.fetch(req, {});
      expect(res.status).toBe(400);
    }

    const blockedReq = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'cf-connecting-ip': testIp,
      },
      body: JSON.stringify({ name: 'Seventh request' }),
    });
    const blockedRes = await worker.fetch(blockedReq, {});
    expect(blockedRes.status).toBe(429);
    expect(Number(blockedRes.headers.get('Retry-After'))).toBeGreaterThanOrEqual(1);
  });

  it('serves known routes with security headers, staging noindex, immutable assets, and true HTTP 404', async () => {
    const assets = createMockAssets();

    // Known production route
    const prodRes = await worker.fetch(
      new Request('https://karnexus.com/services/enterprise-software-development'),
      { ASSETS: assets, ENVIRONMENT: 'production' }
    );
    expect(prodRes.status).toBe(200);
    expect(prodRes.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(prodRes.headers.get('Referrer-Policy')).toBe('strict-origin-when-cross-origin');
    expect(prodRes.headers.get('Permissions-Policy')).toContain('camera=()');
    expect(prodRes.headers.get('Strict-Transport-Security')).toContain('max-age=31536000');
    expect(prodRes.headers.get('X-Robots-Tag')).toBeNull();

    // Staging environment enforces noindex
    const stagingRes = await worker.fetch(
      new Request('https://karnexus-staging.workers.dev/regions/europe'),
      { ASSETS: assets, ENVIRONMENT: 'staging' }
    );
    expect(stagingRes.status).toBe(200);
    expect(stagingRes.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');

    // Unknown route emits genuine HTTP 404 + noindex
    const notFoundRes = await worker.fetch(
      new Request('https://karnexus.com/does-not-exist-404'),
      { ASSETS: assets, ENVIRONMENT: 'production' }
    );
    expect(notFoundRes.status).toBe(404);
    expect(notFoundRes.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');

    // Hashed static asset receives immutable cache header
    const jsAssets = createMockAssets('console.log(1);', 'application/javascript');
    const assetRes = await worker.fetch(
      new Request('https://karnexus.com/assets/index-AbC123.js'),
      { ASSETS: jsAssets, ENVIRONMENT: 'production' }
    );
    expect(assetRes.status).toBe(200);
    expect(assetRes.headers.get('Cache-Control')).toContain('immutable');

    // RSS feed receives 24-hour edge cache header
    const rssAssets = createMockAssets('<rss version="2.0"></rss>', 'application/rss+xml');
    const rssRes = await worker.fetch(
      new Request('https://karnexus.com/rss.xml'),
      { ASSETS: rssAssets, ENVIRONMENT: 'production' }
    );
    expect(rssRes.status).toBe(200);
    expect(rssRes.headers.get('Cache-Control')).toBe('public, max-age=86400');
  });

  it('redirects hidden /products* URLs to /services with HTTP 302 while keeping /odoo-module-support live', async () => {
    const assets = createMockAssets();
    const hiddenProductPaths = [
      '/products',
      '/products/',
      '/products/odoo-connectors',
      '/products/stripe-odoo-connector',
      '/products/unknown-connector',
    ];

    for (const path of hiddenProductPaths) {
      const res = await worker.fetch(new Request(`https://karnexus.com${path}`), {
        ASSETS: assets,
        ENVIRONMENT: 'production',
      });
      expect(res.status, `Expected 302 redirect for ${path}`).toBe(302);
      expect(res.headers.get('Location')).toBe('https://karnexus.com/services');
      expect(res.headers.get('Cache-Control')).toBe('no-store');
    }

    expect(assets.fetch).not.toHaveBeenCalled();

    const supportUrls = [
      'https://karnexus.com/odoo-module-support?module=YOUR_MODULE_NAME&version=18.0',
      'https://karnexus.com/odoo-module-support',
      'https://karnexus.com/support',
    ];

    for (const targetUrl of supportUrls) {
      const res = await worker.fetch(new Request(targetUrl), {
        ASSETS: assets,
        ENVIRONMENT: 'production',
      });
      expect(res.status, `Expected 200 OK for ${targetUrl}`).toBe(200);
      expect(res.headers.get('X-Robots-Tag')).toBeNull();
    }

    expect(assets.fetch).toHaveBeenCalledTimes(supportUrls.length);
  });
});
