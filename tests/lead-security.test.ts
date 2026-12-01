import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  MAX_LEAD_PAYLOAD_BYTES,
  extractClientIp,
  checkRateLimit,
  parseJsonBodyWithLimit,
  verifyTurnstileToken,
} from '../functions/api/_lead-security';
import {
  escapeHtml,
  validateAndPrepareEnquiry,
} from '../functions/api/_enquiry-templates';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Lead validation, sanitization, and email templates', () => {
  it('prepares a valid project enquiry with CRM-ready lead record and both emails', () => {
    const result = validateAndPrepareEnquiry({
      submissionType: 'project_enquiry',
      name: 'Arjun Mehta',
      email: 'arjun@acme-industrial.example',
      company: 'Acme Industrial Ltd',
      country: 'India',
      phone: '+91 98200 00000',
      service: 'Enterprise Software / ERP',
      budget: '$25,000 - $50,000',
      timeline: '1 - 3 months',
      description: 'We need a custom multi-warehouse inventory and BOM approval system integrated with accounting.',
      sourcePage: '/regions/india',
      landingPage: '/scope-estimator',
      utm: { source: 'google', medium: 'organic', campaign: 'erp-india' },
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.data.isModuleSupport).toBe(false);
    expect(result.data.prospectEmail).toBe('arjun@acme-industrial.example');
    expect(result.data.leadRecord.contact.company).toBe('Acme Industrial Ltd');
    expect(result.data.leadRecord.attribution.sourcePage).toBe('/regions/india');
    expect(result.data.leadRecord.attribution.utm.campaign).toBe('erp-india');
    expect(result.data.internalEmail.subject).toContain('[Project Enquiry]');
    expect(result.data.acknowledgementEmail.subject).toContain('Karnexus');
  });

  it('prepares an Odoo module support ticket without requiring company or country', () => {
    const result = validateAndPrepareEnquiry({
      submissionType: 'odoo_module_support',
      name: 'Priya Nair',
      email: 'priya@ops.example',
      service: 'LeadSquared Odoo Connector',
      description: 'Webhook sync returns a 409 conflict when duplicate lead IDs arrive concurrently.',
      supportMeta: {
        ticketId: 'KNX-SUP-1042',
        moduleName: 'knx_leadsquared_connector',
        odooVersion: '18.0',
        odooEdition: 'Enterprise',
        hosting: 'Odoo.sh',
        requestType: 'Bug Report',
        subjectSummary: 'Concurrent webhook 409 conflict',
        traceback: 'ValueError: Duplicate external_id <script>alert(1)</script>',
      },
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.data.isModuleSupport).toBe(true);
    expect(result.data.leadRecord.support?.ticketId).toBe('KNX-SUP-1042');
    expect(result.data.internalEmail.subject).toContain('KNX-SUP-1042');
    expect(result.data.internalEmail.html).not.toContain('<script>');
    expect(result.data.internalEmail.html).toContain('&lt;script&gt;');
  });

  it('rejects honeypot submissions, invalid emails, missing company/country, and short descriptions', () => {
    const bot = validateAndPrepareEnquiry({
      name: 'Spam Bot',
      email: 'bot@spam.example',
      company: 'Spam Corp',
      country: 'US',
      service: 'Custom Software',
      description: 'Valid length description that should still be rejected.',
      honeypot: 'http://spam.example',
    });
    expect(bot.ok).toBe(false);

    const badEmail = validateAndPrepareEnquiry({
      name: 'Jane Doe',
      email: 'not-an-email',
      company: 'Acme',
      country: 'UK',
      service: 'Custom Software',
      description: 'A detailed project requirement description.',
    });
    expect(badEmail.ok).toBe(false);

    const missingCompany = validateAndPrepareEnquiry({
      name: 'Jane Doe',
      email: 'jane@acme.example',
      country: 'UK',
      service: 'Custom Software',
      description: 'A detailed project requirement description.',
    });
    expect(missingCompany.ok).toBe(false);

    const shortDesc = validateAndPrepareEnquiry({
      name: 'Jane Doe',
      email: 'jane@acme.example',
      company: 'Acme',
      country: 'UK',
      service: 'Custom Software',
      description: 'Too short',
    });
    expect(shortDesc.ok).toBe(false);
  });

  it('strips CR/LF header injection characters and escapes HTML tags in email output', () => {
    const result = validateAndPrepareEnquiry({
      name: 'Alice\r\nBcc: attacker@evil.example',
      email: 'alice@acme.example',
      company: 'Acme <b>Corp</b>\r\nInjected',
      country: 'Germany',
      service: 'System Integration',
      description: 'Integrate <script>alert("xss")</script> safely across ERP & CRM.',
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.data.internalEmail.subject).not.toMatch(/[\r\n]/);
    expect(result.data.leadRecord.contact.name).not.toMatch(/[\r\n]/);
    expect(result.data.internalEmail.html).not.toContain('<script>');
    expect(result.data.internalEmail.html).toContain('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
    expect(escapeHtml(`<&>"'`)).toBe('&lt;&amp;&gt;&quot;&#039;');
  });
});

describe('Payload byte caps, IP extraction, rate limiting, and Turnstile verification', () => {
  it('enforces 32 KB payload limit via both Content-Length header and actual body size', async () => {
    const validReq = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test User' }),
    });
    const okRes = await parseJsonBodyWithLimit<{ name: string }>(validReq);
    expect(okRes.ok).toBe(true);
    if (okRes.ok) {
      expect(okRes.data.name).toBe('Test User');
    }

    const declaredOversizeReq = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': String(MAX_LEAD_PAYLOAD_BYTES + 100),
      },
      body: JSON.stringify({ name: 'Small body with huge header' }),
    });
    const declaredRes = await parseJsonBodyWithLimit(declaredOversizeReq);
    expect(declaredRes.ok).toBe(false);
    if (!declaredRes.ok) {
      expect(declaredRes.status).toBe(413);
    }

    const actualOversizeReq = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: 'x'.repeat(MAX_LEAD_PAYLOAD_BYTES + 500) }),
    });
    const actualRes = await parseJsonBodyWithLimit(actualOversizeReq);
    expect(actualRes.ok).toBe(false);
    if (!actualRes.ok) {
      expect(actualRes.status).toBe(413);
    }

    const arrayReq = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      body: JSON.stringify(['not', 'an', 'object']),
    });
    const arrayRes = await parseJsonBodyWithLimit(arrayReq);
    expect(arrayRes.ok).toBe(false);
    if (!arrayRes.ok) {
      expect(arrayRes.status).toBe(400);
    }

    const malformedReq = new Request('https://karnexus.com/api/leads', {
      method: 'POST',
      body: '{invalid-json',
    });
    const malformedRes = await parseJsonBodyWithLimit(malformedReq);
    expect(malformedRes.ok).toBe(false);
    if (!malformedRes.ok) {
      expect(malformedRes.status).toBe(400);
    }
  });

  it('extracts client IP with cf-connecting-ip > x-forwarded-for > x-real-ip priority', () => {
    const cfHeaders = new Headers({
      'cf-connecting-ip': '203.0.113.10',
      'x-forwarded-for': '198.51.100.1, 198.51.100.2',
      'x-real-ip': '192.0.2.5',
    });
    expect(extractClientIp(cfHeaders)).toBe('203.0.113.10');

    const fwdHeaders = new Headers({
      'x-forwarded-for': '198.51.100.25, 10.0.0.1',
      'x-real-ip': '192.0.2.5',
    });
    expect(extractClientIp(fwdHeaders)).toBe('198.51.100.25');

    const realHeaders = new Headers({ 'x-real-ip': '192.0.2.99' });
    expect(extractClientIp(realHeaders)).toBe('192.0.2.99');

    expect(extractClientIp(new Headers())).toBe('unknown');
  });

  it('enforces sliding-window per-IP rate limits cleanly', () => {
    const testIp = '198.51.100.201';
    const config = { maxRequests: 3, windowMs: 60_000 };

    expect(checkRateLimit(testIp, config)).toMatchObject({ allowed: true, remaining: 2 });
    expect(checkRateLimit(testIp, config)).toMatchObject({ allowed: true, remaining: 1 });
    expect(checkRateLimit(testIp, config)).toMatchObject({ allowed: true, remaining: 0 });

    const blocked = checkRateLimit(testIp, config);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(1);
  });

  it('handles env-gated Cloudflare Turnstile verification', async () => {
    // Inactive when secretKey is unset
    const inactive = await verifyTurnstileToken({ token: '' });
    expect(inactive).toEqual({ enforced: false, verified: true });

    // Missing token rejected when secretKey is set
    const missingToken = await verifyTurnstileToken({ secretKey: 'test-secret', token: '   ' });
    expect(missingToken.enforced).toBe(true);
    expect(missingToken.verified).toBe(false);

    // Valid token verified via mocked siteverify endpoint
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ success: true }), { status: 200 })
    );
    const passed = await verifyTurnstileToken({
      secretKey: 'test-secret',
      token: 'valid-turnstile-token',
      remoteIp: '203.0.113.55',
    });
    expect(passed).toEqual({ enforced: true, verified: true });
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    // Failed token rejected cleanly
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ success: false, 'error-codes': ['invalid-input-response'] }), {
        status: 200,
      })
    );
    const failed = await verifyTurnstileToken({
      secretKey: 'test-secret',
      token: 'expired-token',
    });
    expect(failed.enforced).toBe(true);
    expect(failed.verified).toBe(false);
  });
});
