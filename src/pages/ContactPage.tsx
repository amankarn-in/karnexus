import React, { useState } from 'react';
import { EnquiryForm } from '../components/EnquiryForm';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';
import { siteConfig } from '../config/site';
import { MODULE_SUPPORT_ENABLED, PRODUCTS_ENABLED } from '../config/featureFlags';
import { ODOO_VERSIONS, SUPPORT_REQUEST_TYPES, SupportRequestTypeId } from '../config/odooModules';
import { Link, useRouter } from '../context/RouterContext';
import {
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
  LifeBuoy,
} from 'lucide-react';

interface ContactPageProps {
  mode?: 'contact' | 'project-enquiry';
}

export const ContactPage: React.FC<ContactPageProps> = ({ mode = 'contact' }) => {
  const { navigate } = useRouter();
  const [quickModule, setQuickModule] = useState<string>('');
  const [quickVersion, setQuickVersion] = useState<string>('18.0');
  const [quickType, setQuickType] = useState<SupportRequestTypeId>('bug');

  const isEnquiryMode = mode === 'project-enquiry';

  const handleOpenModuleSupport = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickModule.trim()) params.set('module', quickModule.trim());
    if (quickVersion) params.set('version', quickVersion);
    if (quickType) params.set('type', quickType);
    const query = params.toString();
    navigate(query ? `/odoo-module-support?${query}` : '/odoo-module-support');
  };

  return (
    <div className="flex flex-col">
      {/* Midnight Navy Header */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              {isEnquiryMode ? 'Project Enquiry & Scoping' : 'Contact & Project Consultation'}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              {isEnquiryMode ? 'Start a Project Enquiry' : 'Discuss a Project'}
            </h1>

            <p className="text-base text-slate-300 leading-relaxed sm:text-lg">
              {isEnquiryMode
                ? 'Share your project category, operational goals, and timeline below. Every brief is reviewed directly by our software and ERP engineering team.'
                : PRODUCTS_ENABLED
                  ? 'Whether you are planning an enterprise ERP build, custom web or SaaS platform, API integration, or Odoo connector deployment, share your goals below.'
                  : 'Whether you are planning an enterprise ERP build, custom web or SaaS platform, API integration, or Odoo implementation, share your goals below.'}
            </p>

            {MODULE_SUPPORT_ENABLED && (
              <div className="pt-2">
                <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg border border-[#243551] bg-[#16243B]/90 px-4 py-2.5 text-xs sm:text-sm text-slate-200">
                  <LifeBuoy className="h-4 w-4 text-[#38B6A5] shrink-0" aria-hidden="true" />
                  <span>Facing an issue or enquiry on a live Odoo Apps Store module?</span>
                  <Link
                    href="/odoo-module-support"
                    className="inline-flex items-center gap-1 font-semibold text-[#38B6A5] hover:text-white transition whitespace-nowrap"
                  >
                    <span>Open Odoo Module Support</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Form & Contact Info Section */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>

            {/* Right Column: Direct Contact & Preparation Advice */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
                <h2 className="font-display text-lg font-bold text-[#101B2D]">
                  Direct Contact Information
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#176B87] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#101B2D] block text-xs uppercase tracking-wider">
                        Business Email
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.email}?subject=Project%20Enquiry%20-%20Karnexus`}
                        onClick={() =>
                          trackEvent('contact_email_click', {
                            source_page: isEnquiryMode ? '/project-enquiry' : '/contact',
                            destination: 'mailto',
                          })
                        }
                        className="text-[#176B87] hover:text-[#101B2D] underline underline-offset-2 font-medium"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#176B87] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#101B2D] block text-xs uppercase tracking-wider">
                        Delivery Coverage
                      </span>
                      <span className="text-slate-600">
                        {siteConfig.contact.location} (India, Middle East, Europe, UK &amp; North America)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#176B87] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#101B2D] block text-xs uppercase tracking-wider">
                        Response Expectation
                      </span>
                      <span className="text-slate-600">
                        Typically within 1 business day directly from the Karnexus engineering team.
                      </span>
                    </div>
                  </div>

                  {siteConfig.contact.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-[#176B87] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-[#101B2D] block text-xs uppercase tracking-wider">
                          Phone
                        </span>
                        <a
                          href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                          className="text-slate-700 hover:text-[#101B2D]"
                        >
                          {siteConfig.contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {siteConfig.contact.whatsapp && (
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-5 w-5 text-[#176B87] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-[#101B2D] block text-xs uppercase tracking-wider">
                          WhatsApp
                        </span>
                        <a
                          href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('contact_whatsapp_click', {
                              source_page: isEnquiryMode ? '/project-enquiry' : '/contact',
                              destination: 'whatsapp',
                            })
                          }
                          className="text-[#176B87] hover:text-[#101B2D] underline underline-offset-2"
                        >
                          Message on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#101B2D]">
                  What Helps in Your Project Brief
                </h3>

                <ul className="space-y-3 text-xs text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#101B2D]">Current System:</strong> Your current ERP or
                      Odoo version (e.g. 16, 17, 18) or backend framework.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#101B2D]">Connected Platforms:</strong> External CRMs
                      (LeadSquared, Kylas, Freshsales), payment gateways, logistics, or storefronts.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#101B2D]">Operational Goals:</strong> Workflows needing
                      automation, reporting visibility, or modernization.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#101B2D]">Target Window:</strong> Desired project start
                      or production rollout milestone.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/70 p-4 text-xs text-slate-500 flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                <span>
                  All shared project details, schemas, and operational requirements remain strictly
                  confidential. Mutual NDAs are executed upon request prior to technical audits.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section: Dedicated Odoo Apps Store Module Support */}
      {MODULE_SUPPORT_ENABLED && (
        <section
          id="odoo-module-support"
          className="border-t border-slate-200 bg-white py-14 lg:py-16"
        >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 sm:p-8 lg:p-10">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#176B87]">
                <LifeBuoy className="h-4 w-4 shrink-0" />
                <span>{PRODUCTS_ENABLED ? 'Karnexus Products' : 'Odoo Apps Store'}</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-slate-600">Odoo Module Support Portal</span>
              </div>

              <h2 className="font-display text-2xl font-bold tracking-tight text-[#101B2D] sm:text-3xl text-balance">
                Looking for Support on an Odoo Store Module?
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                Report a bug, get installation guidance, attach an Odoo traceback, or request a
                version upgrade or feature enhancement on our dedicated module support portal.
              </p>

              <div className="pt-1">
                <Link
                  href="/odoo-module-support"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
                >
                  <span>Go directly to Odoo Module Support</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <form
              onSubmit={handleOpenModuleSupport}
              className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-quick-module"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Module Name <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    id="contact-quick-module"
                    value={quickModule}
                    onChange={(e) => setQuickModule(e.target.value)}
                    placeholder="e.g. knx_leadsquared_connector or App Name"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#101B2D] placeholder:text-slate-400 focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-quick-version"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Odoo Version
                  </label>
                  <select
                    id="contact-quick-version"
                    value={quickVersion}
                    onChange={(e) => setQuickVersion(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#101B2D] tabular-nums focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
                  >
                    {ODOO_VERSIONS.map((version) => (
                      <option key={version} value={version}>
                        {version === 'Older / Custom' ? version : `Odoo ${version}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-quick-type"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Request Type
                  </label>
                  <select
                    id="contact-quick-type"
                    value={quickType}
                    onChange={(e) => setQuickType(e.target.value as SupportRequestTypeId)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#101B2D] focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
                  >
                    {SUPPORT_REQUEST_TYPES.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#101B2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#176B87] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span>Open Module Support Form</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
        </section>
      )}
    </div>
  );
};
