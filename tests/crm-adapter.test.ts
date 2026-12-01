import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  validateSafeHttpsWebhookUrl,
  dispatchToCrmAdapter,
  type NormalizedLeadRecord,
} from '../functions/api/_crm-adapter';

afterEach(() => {
  vi.restoreAllMocks();
});

const SAMPLE_LEAD: NormalizedLeadRecord = {
  submissionType: 'project_enquiry',
  submittedAt: '2026-12-01T10:00:00.000Z',
  contact: {
    name: 'Elena Rostova',
    email: 'elena@nordic-mfg.example',
    company: 'Nordic Manufacturing GmbH',
    country: 'Germany',
    phone: '+49 30 000000',
  },
  project: {
    category: 'Enterprise Software / ERP',
    budget: '$50,000+',
    timeline: '3 - 6 months',
    description: 'Multi-entity inventory and Odoo ERP integration across two European plants.',
  },
  attribution: {
    sourcePage: '/regions/europe',
    landingPage: '/solutions/manufacturing',
    referrer: 'Direct',
    utm: {
      source: 'linkedin',
      medium: 'social',
      campaign: 'eu-erp',
      term: '',
      content: '',
    },
  },
};

describe('CRM webhook SSRF URL validation', () => {
  it('allows valid public HTTPS webhook URLs', () => {
    const parsed = validateSafeHttpsWebhookUrl('https://crm.karnexus-partner.example/api/leads');
    expect(parsed).not.toBeNull();
    expect(parsed?.hostname).toBe('crm.karnexus-partner.example');
  });

  it('blocks non-HTTPS, localhost, RFC1918 private, link-local metadata, CGNAT, and IPv6 local targets', () => {
    const blockedUrls = [
      'http://crm.example.com/webhook',
      'ftp://crm.example.com/webhook',
      'https://localhost/webhook',
      'https://sub.localhost/webhook',
      'https://127.0.0.1/webhook',
      'https://0.0.0.0/webhook',
      'https://10.0.0.4/webhook',
      'https://172.16.0.10/webhook',
      'https://172.31.255.254/webhook',
      'https://192.168.1.20/webhook',
      'https://169.254.169.254/latest/meta-data/',
      'https://100.64.0.1/webhook',
      'https://[::1]/webhook',
      'https://[fe80::1]/webhook',
      'https://[fd12:3456:789a::1]/webhook',
      'https://erp.internal/webhook',
      'https://odoo.local/webhook',
      'not-a-valid-url',
    ];

    for (const url of blockedUrls) {
      expect(validateSafeHttpsWebhookUrl(url), `Expected SSRF guard to block ${url}`).toBeNull();
    }
  });
});

describe('CRM adapter dispatch and HMAC-SHA256 signing', () => {
  it('skips cleanly when CRM_WEBHOOK_URL is not configured', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const result = await dispatchToCrmAdapter({}, SAMPLE_LEAD);
    expect(result).toEqual({ configured: false, delivered: false });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('rejects private/unsafe webhook URLs without making outbound network requests', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    vi.spyOn(console, 'warn').mockImplementation(() => {});

    const result = await dispatchToCrmAdapter(
      { CRM_WEBHOOK_URL: 'https://169.254.169.254/latest/meta-data/' },
      SAMPLE_LEAD
    );

    expect(result.configured).toBe(true);
    expect(result.delivered).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('sends signed JSON webhook payload with valid sha256 HMAC header', async () => {
    let capturedHeaders: Record<string, string> = {};
    let capturedBody = '';

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      capturedHeaders = (init?.headers as Record<string, string>) || {};
      capturedBody = String(init?.body || '');
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });

    const result = await dispatchToCrmAdapter(
      {
        CRM_WEBHOOK_URL: 'https://hooks.example.com/karnexus-leads',
        CRM_WEBHOOK_SECRET: 'super-secret-signing-key',
      },
      SAMPLE_LEAD
    );

    expect(result).toEqual({
      configured: true,
      delivered: true,
      provider: 'webhook',
    });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(capturedHeaders['X-Karnexus-Signature']).toMatch(/^sha256=[a-f0-9]{64}$/);

    const parsedBody = JSON.parse(capturedBody) as {
      event: string;
      version: string;
      lead: NormalizedLeadRecord;
    };
    expect(parsedBody.event).toBe('karnexus.lead.received');
    expect(parsedBody.version).toBe('1.0');
    expect(parsedBody.lead.contact.email).toBe('elena@nordic-mfg.example');
  });

  it('formats Odoo crm.lead payload when CRM_PROVIDER is set to odoo', async () => {
    let capturedBody = '';

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      capturedBody = String(init?.body || '');
      return new Response(JSON.stringify({ id: 42 }), { status: 201 });
    });

    const result = await dispatchToCrmAdapter(
      {
        CRM_WEBHOOK_URL: 'https://odoo-gateway.example.com/crm/lead',
        CRM_PROVIDER: 'odoo',
      },
      SAMPLE_LEAD
    );

    expect(result).toEqual({
      configured: true,
      delivered: true,
      provider: 'odoo',
    });

    const parsedBody = JSON.parse(capturedBody) as Record<string, unknown>;
    expect(parsedBody.type).toBe('opportunity');
    expect(parsedBody.email_from).toBe('elena@nordic-mfg.example');
    expect(parsedBody.partner_name).toBe('Nordic Manufacturing GmbH');
    expect(parsedBody.x_source_page).toBe('/regions/europe');
  });

  it('reports non-2xx HTTP failures without throwing unhandled rejections', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('Upstream Error', { status: 502 })
    );

    const result = await dispatchToCrmAdapter(
      { CRM_WEBHOOK_URL: 'https://hooks.example.com/failing' },
      SAMPLE_LEAD
    );

    expect(result.configured).toBe(true);
    expect(result.delivered).toBe(false);
    expect(result.error).toContain('502');
  });
});
