/**
 * Provider-agnostic, environment-gated CRM delivery adapter.
 * Consumes the normalized lead record after email notification succeeds,
 * enabling Odoo CRM or webhook pipeline forwarding without modifying forms.
 */

export interface NormalizedLeadRecord {
  submissionType: 'project_enquiry' | 'odoo_module_support';
  submittedAt: string;
  contact: {
    name: string;
    email: string;
    company: string;
    country: string;
    phone: string;
  };
  project: {
    category: string;
    budget: string;
    timeline: string;
    description: string;
  };
  attribution: {
    sourcePage: string;
    landingPage: string;
    referrer: string;
    utm: {
      source: string;
      medium: string;
      campaign: string;
      term: string;
      content: string;
    };
  };
  support?: {
    ticketId: string;
    moduleName: string;
    odooVersion: string;
    odooEdition: string;
    hosting: string;
    requestType: string;
    orderRef: string;
    subjectSummary: string;
  };
}

export interface CrmAdapterEnv {
  CRM_WEBHOOK_URL?: string;
  CRM_WEBHOOK_SECRET?: string;
  CRM_PROVIDER?: string;
}

export interface CrmDeliveryResult {
  configured: boolean;
  delivered: boolean;
  provider?: string;
  error?: string;
}

function isPrivateOrBlockedHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');

  if (
    lower === 'localhost' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal') ||
    lower.endsWith('.localhost')
  ) {
    return true;
  }

  // Block IPv4 loopback, private RFC1918, link-local / cloud metadata ranges
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(lower);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (a === 127 || a === 10 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }

  // Block IPv6 unique-local (fc00::/7) and link-local (fe80::/10)
  if (/^(fc|fd|fe8|fe9|fea|feb)/i.test(lower) && lower.includes(':')) {
    return true;
  }

  return false;
}

export function validateSafeHttpsWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    if (!parsed.hostname || isPrivateOrBlockedHostname(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function computeHmacSha256Hex(secret: string, body: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(body));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function buildCrmBody(provider: string, record: NormalizedLeadRecord): Record<string, unknown> {
  if (provider === 'odoo') {
    // Odoo crm.lead compatible payload structure for webhook/automation ingestion
    return {
      name:
        record.submissionType === 'odoo_module_support' && record.support
          ? `[Support ${record.support.ticketId}] ${record.support.moduleName}`
          : `[Website] ${record.project.category} – ${record.contact.company || record.contact.name}`,
      contact_name: record.contact.name,
      email_from: record.contact.email,
      partner_name: record.contact.company,
      phone: record.contact.phone || undefined,
      country_name: record.contact.country || undefined,
      description: record.project.description,
      x_project_category: record.project.category,
      x_budget_range: record.project.budget || undefined,
      x_expected_timeline: record.project.timeline || undefined,
      x_source_page: record.attribution.sourcePage,
      x_landing_page: record.attribution.landingPage,
      x_utm_source: record.attribution.utm.source || undefined,
      x_utm_medium: record.attribution.utm.medium || undefined,
      x_utm_campaign: record.attribution.utm.campaign || undefined,
      x_submitted_at: record.submittedAt,
      type: 'opportunity',
    };
  }

  return {
    event: 'karnexus.lead.received',
    version: '1.0',
    lead: record,
  };
}

export async function dispatchToCrmAdapter(
  env: CrmAdapterEnv,
  record: NormalizedLeadRecord
): Promise<CrmDeliveryResult> {
  const rawUrl = env.CRM_WEBHOOK_URL?.trim();
  if (!rawUrl) {
    return { configured: false, delivered: false };
  }

  const safeUrl = validateSafeHttpsWebhookUrl(rawUrl);
  if (!safeUrl) {
    console.warn('CRM adapter skipped: CRM_WEBHOOK_URL must be a public HTTPS URL.');
    return {
      configured: true,
      delivered: false,
      error: 'Invalid CRM webhook URL configuration.',
    };
  }

  const provider = (env.CRM_PROVIDER?.trim().toLowerCase() || 'webhook');
  const serializedBody = JSON.stringify(buildCrmBody(provider, record));
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'Karnexus-Lead-Pipeline/1.0',
  };

  const secret = env.CRM_WEBHOOK_SECRET?.trim();
  if (secret) {
    try {
      const signature = await computeHmacSha256Hex(secret, serializedBody);
      headers['X-Karnexus-Signature'] = `sha256=${signature}`;
    } catch {
      // Proceed without signature header if subtle crypto unavailable
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(safeUrl.toString(), {
      method: 'POST',
      headers,
      body: serializedBody,
      signal: controller.signal,
    });

    if (!res.ok) {
      return {
        configured: true,
        delivered: false,
        provider,
        error: `CRM endpoint responded with HTTP ${res.status}`,
      };
    }

    return {
      configured: true,
      delivered: true,
      provider,
    };
  } catch (err: unknown) {
    return {
      configured: true,
      delivered: false,
      provider,
      error: err instanceof Error ? err.message : 'CRM webhook request failed',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
