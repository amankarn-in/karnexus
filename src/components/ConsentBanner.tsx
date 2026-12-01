import React, { useEffect, useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import {
  ConsentStatus,
  getAnalyticsConsent,
  setAnalyticsConsent,
  subscribeConsentChanges,
  subscribeConsentReopen,
} from '../utils/consent';
import { trackPageView } from '../utils/analytics';
import { ShieldCheck, X } from 'lucide-react';

/**
 * Compact EU/GDPR opt-in analytics consent bar.
 * Respects the 15% mobile sticky viewport budget and never blocks primary page interaction.
 */
export const ConsentBanner: React.FC = () => {
  const { currentPath } = useRouter();
  const [status, setStatus] = useState<ConsentStatus>(() => getAnalyticsConsent());
  const [manualOpen, setManualOpen] = useState<boolean>(false);

  useEffect(() => {
    const unsubStatus = subscribeConsentChanges((next) => setStatus(next));
    const unsubReopen = subscribeConsentReopen(() => setManualOpen(true));
    return () => {
      unsubStatus();
      unsubReopen();
    };
  }, []);

  useEffect(() => {
    if (!manualOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setManualOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [manualOpen]);

  const isVisible = status === 'undecided' || manualOpen;
  if (!isVisible) return null;

  const handleAccept = () => {
    setAnalyticsConsent('accepted');
    setManualOpen(false);
    trackPageView(currentPath, document.title);
  };

  const handleEssentialOnly = () => {
    setAnalyticsConsent('essential');
    setManualOpen(false);
  };

  return (
    <aside
      role="region"
      aria-label="Analytics and cookie preferences"
      className="print:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#243551] bg-[#101B2D]/98 text-slate-200 backdrop-blur-md shadow-xl animate-fade-in"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
        <div className="flex items-start gap-2.5 text-xs sm:text-sm leading-snug text-slate-300">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#38B6A5]"
            aria-hidden="true"
          />
          <p className="max-w-3xl">
            <strong className="font-semibold text-white">Privacy &amp; Analytics:</strong>{' '}
            Karnexus loads optional Google Analytics only if you opt in. Essential site
            navigation and project enquiry forms work without analytics cookies.{' '}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#38B6A5] underline underline-offset-2 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            {status !== 'undecided' && (
              <span className="ml-2 font-mono text-[11px] text-slate-400">
                (Current: {status === 'accepted' ? 'Analytics Enabled' : 'Essential Only'})
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleEssentialOnly}
            className="rounded-lg border border-slate-600 bg-[#16243B] px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-slate-400 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5]"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="rounded-lg bg-[#176B87] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D7F9F] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5]"
          >
            Accept Analytics
          </button>
          {manualOpen && status !== 'undecided' && (
            <button
              type="button"
              onClick={() => setManualOpen(false)}
              aria-label="Close privacy preferences"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-[#16243B] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
