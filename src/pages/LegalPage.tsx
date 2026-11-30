import React from 'react';
import { Link } from '../context/RouterContext';
import { siteConfig } from '../config/site';
import { ArrowLeft, Mail } from 'lucide-react';

interface LegalPageProps {
  variant: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ variant }) => {
  const isPrivacy = variant === 'privacy';

  return (
    <div className="flex flex-col">
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Karnexus Home</span>
          </Link>

          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#38B6A5]">
            Legal &amp; Governance
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>

          <p className="text-sm text-slate-300">
            Applies to {siteConfig.domain} and commercial communications with {siteConfig.companyName}.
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
                    1. Information We Collect
                  </h2>
                  <p>
                    When you submit a project enquiry or Odoo module support ticket through{' '}
                    {siteConfig.domain}, we collect the information you voluntarily provide: your
                    name, business email address, company name, project scope or technical support
                    query, and any module/version context included in the form.
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    2. How We Use Your Information
                  </h2>
                  <p>
                    Submitted details are used solely to review your request, prepare technical
                    responses or project scoping proposals, and deliver requested product support.
                    We do not sell, rent, or distribute your contact information to third-party
                    marketing lists.
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    3. Confidentiality &amp; Security
                  </h2>
                  <p>
                    All business workflows, schemas, architecture diagrams, and operational details
                    shared during consultation or support are treated as confidential. Please never
                    include live production passwords, database credentials, or API secret keys in
                    web contact forms. Mutual Non-Disclosure Agreements (NDAs) are available upon
                    request prior to technical audits.
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    4. Data Retention &amp; Contact
                  </h2>
                  <p>
                    We retain enquiry and support communications only as long as necessary to
                    respond to your inquiry, fulfill contractual obligations, or comply with legal
                    requirements. To request deletion or correction of your submitted information,
                    email{' '}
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
                    Content published on {siteConfig.domain} describes the software engineering
                    services of Karnexus Engineering and the commercial software roadmap and modules
                    of Karnexus Products. All service deliverables, timelines, intellectual property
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
                    LeadSquared, Kylas, Freshsales, Razorpay, Cashfree, PayU, Shiprocket, Delhivery,
                    WhatsApp, and other third-party product names are trademarks of their respective
                    owners and are referenced strictly to identify integration compatibility.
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
                <Mail className="h-4 w-4" />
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
