/**
 * First-party EU/GDPR analytics consent preference manager for Karnexus.
 * Strictly blocks optional Google Analytics (gtag.js) script loading until
 * explicit visitor opt-in, while preserving a quiet preference reopen trigger.
 */

export type ConsentStatus = 'undecided' | 'accepted' | 'essential';

export interface StoredConsentRecord {
  status: Exclude<ConsentStatus, 'undecided'>;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = 'knx_analytics_consent_v1';

type ConsentListener = (status: ConsentStatus) => void;
const consentListeners = new Set<ConsentListener>();
const reopenListeners = new Set<() => void>();

export function getAnalyticsConsent(): ConsentStatus {
  if (typeof window === 'undefined') return 'undecided';
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return 'undecided';
    const parsed = JSON.parse(raw) as Partial<StoredConsentRecord>;
    if (parsed.status === 'accepted' || parsed.status === 'essential') {
      return parsed.status;
    }
    return 'undecided';
  } catch {
    return 'undecided';
  }
}

export function hasAnalyticsConsent(): boolean {
  return getAnalyticsConsent() === 'accepted';
}

export function setAnalyticsConsent(status: Exclude<ConsentStatus, 'undecided'>): void {
  if (typeof window !== 'undefined') {
    try {
      const record: StoredConsentRecord = {
        status,
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota or sandbox restrictions
    }
  }

  for (const listener of consentListeners) {
    listener(status);
  }
}

export function clearAnalyticsConsentForTesting(): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
}

export function subscribeConsentChanges(listener: ConsentListener): () => void {
  consentListeners.add(listener);
  return () => {
    consentListeners.delete(listener);
  };
}

export function openConsentPreferences(): void {
  for (const listener of reopenListeners) {
    listener();
  }
}

export function subscribeConsentReopen(listener: () => void): () => void {
  reopenListeners.add(listener);
  return () => {
    reopenListeners.delete(listener);
  };
}
