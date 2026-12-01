import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  CONSENT_STORAGE_KEY,
  getAnalyticsConsent,
  hasAnalyticsConsent,
  openConsentPreferences,
  setAnalyticsConsent,
  subscribeConsentChanges,
  subscribeConsentReopen,
} from '../src/utils/consent';
import { initAnalytics } from '../src/utils/analytics';

function installMockBrowserStorage() {
  const store = new Map<string, string>();
  const mockLocalStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };

  vi.stubGlobal('window', {
    localStorage: mockLocalStorage,
    location: { href: 'https://karnexus.com/regions/europe' },
  });
  return store;
}

describe('EU/GDPR opt-in analytics consent manager', () => {
  beforeEach(() => {
    installMockBrowserStorage();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('defaults to undecided and blocks analytics initialization prior to opt-in', () => {
    expect(getAnalyticsConsent()).toBe('undecided');
    expect(hasAnalyticsConsent()).toBe(false);
    expect(initAnalytics()).toBe(false);
  });

  it('keeps analytics disabled when visitor selects essential only', () => {
    setAnalyticsConsent('essential');
    expect(getAnalyticsConsent()).toBe('essential');
    expect(hasAnalyticsConsent()).toBe(false);
    expect(initAnalytics()).toBe(false);
  });

  it('enables analytics initialization only after explicit opt-in acceptance', () => {
    const events: string[] = [];
    const unsub = subscribeConsentChanges((next) => events.push(next));

    setAnalyticsConsent('accepted');
    expect(getAnalyticsConsent()).toBe('accepted');
    expect(hasAnalyticsConsent()).toBe(true);
    expect(initAnalytics()).toBe(true);
    expect(events).toEqual(['accepted']);

    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    expect(raw).toContain('"status":"accepted"');
    unsub();
  });

  it('notifies subscribers when Cookie Preferences is reopened from footer', () => {
    const reopenSpy = vi.fn();
    const unsub = subscribeConsentReopen(reopenSpy);

    openConsentPreferences();
    expect(reopenSpy).toHaveBeenCalledTimes(1);

    unsub();
    openConsentPreferences();
    expect(reopenSpy).toHaveBeenCalledTimes(1);
  });
});
