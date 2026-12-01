import React, { useEffect, useState } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { siteConfig } from '../config/site';
import {
  CONSENT_STORAGE_KEY,
  ConsentStatus,
  getAnalyticsConsent,
  openConsentPreferences,
  subscribeConsentChanges,
} from '../utils/consent';
import { ArrowLeft, Mail, ShieldCheck, SlidersHorizontal } from 'lucide-react';

interface LegalPageProps {
  variant: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ variant }) => {
  const isPrivacy = variant === 'privacy';
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>(() => getAnalyticsConsent());

  useEffect(() => {
    if (!isPrivacy) return;
    setConsentStatus(getAnalyticsConsent());
    return subscribeConsentChanges((next) => setConsentStatus(next));
  }, [isPrivacy]);

  const consentLabel =
    consentStatus === 'accepted'
      ? 'Analytics Enabled (Opted In)'
      : consentStatus === 'essential'
        ? 'Essential Only (Analytics Disabled)'
        : 'Not Yet Set (Analytics Blocked by Default)';

  return (
    <div className="flex flex-col">
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs variant="dark" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Karnexus Home</span>
          </Link>

          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#38B6A5]">
            Legal &amp; Governance
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>

          <p className="text-sm text-slate-300">
            Applies to {siteConfig.domain} and commercial communications with{' '}
            {siteConfig.companyName}.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-14 lg:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-10 space-y-8 text-sm text-slate-600 leading-relaxed">
            {isPrivacy ? (
              <>
                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    1. Information You Provide
                  </h2>
                  <p>
                    When you submit a project enquiry or Odoo module support ticket through{' '}
                    {siteConfig.domain}, we collect the information you voluntarily provide: your
                    name, business email address, company name, country, optional phone or WhatsApp
                    number, project scope or technical support description, and any Odoo version or
                    calculator/estimator summary you choose to attach.
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    2. How We Use Submitted Data
                  </h2>
                  <p>
                    Submitted details are delivered directly to the Karnexus engineering team (via
                    transactional email and, where configured, our internal CRM webhook) solely to
                    review your request, send an automated receipt acknowledgement, prepare scoping
                    proposals, or deliver requested Odoo module support. We never sell, rent, or
                    distribute your contact information to third-party marketing lists.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    3. Optional Google Analytics &amp; EU/GDPR Opt-In Consent
                  </h2>
                  <p>
                    Karnexus enforces strict opt-in analytics gating. Third-party Google Analytics 4
                    (<code className="font-mono text-xs text-[#101B2D]">gtag.js</code>) is{' '}
                    <strong className="text-[#101B2D]">blocked by default</strong> and will not load
                    or set analytics cookies unless you explicitly click{' '}
                    <strong className="text-[#101B2D]">Accept Analytics</strong> in our privacy
                    banner.
                  </p>
                  <p>
                    Your choice is stored locally in your browser under the first-party key{' '}
                    <code className="font-mono text-xs text-[#101B2D]">{CONSENT_STORAGE_KEY}</code>{' '}
                    so we remember whether you selected <em>Accept Analytics</em> or{' '}
                    <em>Essential Only</em>. Essential site navigation, calculators, and enquiry
                    forms operate identically without analytics cookies.
                  </p>

                  {/* Live Consent Preference Control */}
                  <div className="rounded-xl border border-[#176B87]/25 bg-[#F4F7FA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <ShieldCheck
                        className="h-5 w-5 text-[#176B87] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#176B87]">
                          Current Browser Analytics Preference
                        </div>
                        <div className="text-sm font-bold text-[#101B2D]">{consentLabel}</div>
                        <p className="text-xs text-slate-600">
                          You can update or revoke optional analytics consent at any time.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openConsentPreferences()}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#101B2D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#176B87] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] focus-visible:ring-offset-2"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Manage Cookie Preferences</span>
                    </button>
                  </div>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    4. Anti-Spam Verification &amp; First-Party Session Context
                  </h2>
                  <p>
                    To protect enquiry and support endpoints from automated abuse, our forms use
                    Cloudflare Turnstile human verification, honeypot validation, and server-side
                    edge rate limiting. We also capture strictly first-party, non-PII session
                    attribution (landing page path, referrer host, and standard UTM campaign tags)
                    and optional browser <code className="font-mono text-xs text-[#101B2D]">sessionStorage</code>{' '}
                    drafts when you transfer a Scope Estimator or 3-Year TCO brief into the Project
                    Enquiry form.
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    5. Confidentiality, Security &amp; Data Deletion
                  </h2>
                  <p>
                    All business workflows, database schemas, architecture diagrams, and operational
                    details shared during consultation or support are treated as strictly
                    confidential. Please never submit live production passwords, database
                    credentials, or API secret keys via web contact forms. Mutual Non-Disclosure
                    Agreements (NDAs) are available upon request prior to technical audits.
                  </p>
                  <p>
                    We retain enquiry and support communications only as long as necessary to
                    respond to your request, fulfill contractual obligations, or comply with
                    applicable law. To request access, correction, or deletion of your submitted
                    information under GDPR or other applicable privacy frameworks, email{' '}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-[#176B87] underline underline-offset-2"
                    >
                      {siteConfig.contact.email}
                    </a>
                    .
                  </p>
                </section>
              </>
            ) : (
              <>
                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    1. Website Information &amp; Scope
                  </h2>
                  <p>
                    Content published on {siteConfig.domain}—including interactive Scope Estimator
                    outputs and 3-Year ERP TCO planning models—describes the software engineering
                    services of Karnexus Engineering and the commercial software roadmap and modules
                    of Karnexus Products. All binding deliverables, timelines, intellectual property
                    ownership, and commercial fees are governed exclusively by a signed Statement of
                    Work (SOW) or Master Services Agreement (MSA).
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    2. Product Roadmap &amp; Compatibility Notices
                  </h2>
                  <p>
                    Commercial integration products marked as <em>Planned</em> or{' '}
                    <em>In Development</em> represent active roadmap specifications and are subject
                    to architectural refinement prior to general release. Supported Odoo versions,
                    external API requirements, and license terms are published officially upon
                    product release.
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    3. Third-Party Platforms &amp; Trademarks
                  </h2>
                  <p>
                    Karnexus is an independent software engineering and product company. Odoo,
                    LeadSquared, Kylas, Freshsales, Razorpay, Stripe, Cashfree, PayU, Shiprocket,
                    Delhivery, WhatsApp, and other third-party product names are trademarks of their
                    respective owners and are referenced strictly to identify integration
                    compatibility.
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    4. Contact
                  </h2>
                  <p>
                    Questions regarding commercial terms, licensing, or website governance can be
                    directed to{' '}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-[#176B87] underline underline-offset-2"
                    >
                      {siteConfig.contact.email}
                    </a>
                    .
                  </p>
                </section>
              </>
            )}

            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>

              <div className="flex items-center gap-4 text-xs font-semibold">
                <Link
                  href={isPrivacy ? '/terms-and-conditions' : '/privacy-policy'}
                  className="text-slate-600 hover:text-[#101B2D] transition"
                >
                  {isPrivacy ? 'Read Terms & Conditions' : 'Read Privacy Policy'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
