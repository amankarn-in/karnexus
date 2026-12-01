/**
 * Lightweight first-touch UTM & referring-page attribution helper.
 * Preserves campaign parameters and source page across SPA navigation
 * so email-first enquiries carry clean CRM-ready attribution metadata.
 */

export interface UtmAttribution {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
}

export interface LeadAttribution {
  landingPage: string;
  sourcePage: string;
  referrer: string;
  utm: UtmAttribution;
}

const STORAGE_KEY = 'knx_lead_attribution_v1';

const EMPTY_UTM: UtmAttribution = {
  source: '',
  medium: '',
  campaign: '',
  term: '',
  content: '',
};

function sanitizeParam(value: string | null, maxLen = 120): string {
  if (!value) return '';
  return value.trim().slice(0, maxLen);
}

function readStored(): LeadAttribution | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LeadAttribution;
    if (parsed && typeof parsed === 'object' && parsed.utm) {
      return parsed;
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  return null;
}

function writeStored(data: LeadAttribution): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

export function captureAttribution(pathname: string, search: string): LeadAttribution {
  const existing = readStored();
  const params = new URLSearchParams(search);

  const incomingUtm: UtmAttribution = {
    source: sanitizeParam(params.get('utm_source')),
    medium: sanitizeParam(params.get('utm_medium')),
    campaign: sanitizeParam(params.get('utm_campaign')),
    term: sanitizeParam(params.get('utm_term')),
    content: sanitizeParam(params.get('utm_content')),
  };

  const hasIncomingUtm = Object.values(incomingUtm).some(Boolean);
  const currentRoute = pathname || '/';

  // Track the last non-enquiry page as the conversion source page
  const isEnquiryRoute = currentRoute === '/contact' || currentRoute === '/project-enquiry';

  const next: LeadAttribution = {
    landingPage: existing?.landingPage || currentRoute,
    sourcePage: isEnquiryRoute
      ? existing?.sourcePage || currentRoute
      : currentRoute,
    referrer:
      existing?.referrer ||
      (typeof document !== 'undefined' ? sanitizeParam(document.referrer, 240) : ''),
    utm: hasIncomingUtm ? incomingUtm : existing?.utm || { ...EMPTY_UTM },
  };

  writeStored(next);
  return next;
}

export function getAttribution(fallbackPath?: string): LeadAttribution {
  const existing = readStored();
  if (existing) return existing;
  return {
    landingPage: fallbackPath || '/',
    sourcePage: fallbackPath || '/',
    referrer: typeof document !== 'undefined' ? sanitizeParam(document.referrer, 240) : '',
    utm: { ...EMPTY_UTM },
  };
}
