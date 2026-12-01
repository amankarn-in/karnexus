import React, { useState } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NotFoundPage } from './NotFoundPage';
import { trackEvent } from '../utils/analytics';
import { getRegionBySlug, KARNEXUS_REGIONS } from '../config/regions';
import { getInsightBySlug } from '../config/workAndInsights';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  ShieldCheck,
} from 'lucide-react';

interface RegionDetailPageProps {
  slug: string;
}

export const RegionDetailPage: React.FC<RegionDetailPageProps> = ({ slug }) => {
  const region = getRegionBySlug(slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!region) {
    return <NotFoundPage />;
  }

  const relatedInsights = region.recommendedInsightSlugs
    .map((s) => getInsightBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const otherRegions = KARNEXUS_REGIONS.filter((r) => r.slug !== region.slug);

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />

          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-300">
              <span className="font-semibold uppercase tracking-[0.16em] text-[#38B6A5]">
                Global Delivery · Market {region.number}
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>{region.name}</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              {region.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {region.summary}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 font-mono text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Clock className="h-3.5 w-3.5 text-[#38B6A5]" />
                {region.collaborationWindow}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={`/project-enquiry?country=${encodeURIComponent(region.defaultCountryHint)}`}
                onClick={() =>
                  trackEvent('service_cta_click', {
                    category: `Region: ${region.name}`,
                    country: region.defaultCountryHint,
                    cta_label: 'Discuss a Project',
                    source_page: region.path,
                    destination: '/project-enquiry',
                  })
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
              >
                <span>Discuss a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/scope-estimator"
                onClick={() =>
                  trackEvent('service_cta_click', {
                    category: `Region: ${region.name}`,
                    country: region.defaultCountryHint,
                    cta_label: 'Launch Scope Estimator',
                    source_page: region.path,
                    destination: '/scope-estimator',
                  })
                }
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white hover:border-slate-400 transition whitespace-nowrap"
              >
                <span>Estimate Project Scope</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Ecosystem & Compliance Readiness */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Regional Architecture &amp; Ecosystem Fit
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Engineered for {region.name} Compliance, Payments &amp; Operations
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {region.deliveryPosture}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {region.ecosystemGroups.map((group, idx) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/70 p-6 space-y-4"
              >
                <div className="font-mono text-xs font-semibold text-[#176B87]">
                  0{idx + 1}. {group.category}
                </div>
                <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities for This Market */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-2.5">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Core Engineering Practices
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                How Organizations in {region.shortLabel} Engage Karnexus
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>View Full Service Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {region.priorityCapabilities.map((cap) => (
              <Link
                key={cap.title}
                href={cap.href}
                className="group rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4 hover:border-[#176B87]/50 transition"
              >
                <div className="space-y-2.5">
                  <h3 className="font-display text-lg font-bold text-[#101B2D] group-hover:text-[#176B87] transition">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{cap.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] group-hover:text-[#101B2D] transition">
                  <span>Explore Practice</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>

          {/* Transparent Global Governance Strip */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3 max-w-3xl">
              <ShieldCheck className="h-5 w-5 text-[#176B87] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="font-display text-base font-bold text-[#101B2D]">
                  Transparent Global Delivery, Full IP Ownership &amp; Mutual NDA
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every Karnexus engagement runs directly in your Git repositories and cloud
                  environments with documented architecture, weekly staging demos, and zero vendor
                  lock-in.
                </p>
              </div>
            </div>

            <Link
              href="/about/our-approach"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap shrink-0"
            >
              <span>Our Delivery Approach</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Regional FAQs & Related Resources */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Delivery &amp; Technical Questions
              </div>
              <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                {region.name} Engagement FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {region.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-[#F4F7FA]/55 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87]"
                    >
                      <span className="font-display text-base font-bold text-[#101B2D]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#176B87]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-200/80">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            {relatedInsights.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Recommended Technical Guides</span>
                </div>
                <div className="space-y-3">
                  {relatedInsights.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/insights/${guide.slug}`}
                      className="block group rounded-lg border border-slate-200 bg-white p-4 hover:border-[#176B87]/50 transition space-y-1"
                    >
                      <div className="font-mono text-[11px] text-slate-500">
                        <span className="text-[#176B87] font-semibold">{guide.categoryLabel}</span>
                        <span className="px-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{guide.readTime}</span>
                      </div>
                      <div className="font-display text-sm font-bold text-[#101B2D] group-hover:text-[#176B87] transition">
                        {guide.title}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                <Globe className="h-3.5 w-3.5 text-[#176B87]" />
                <span>Other Global Markets We Serve</span>
              </div>
              <ul className="space-y-2.5 text-sm">
                {otherRegions.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.path}
                      className="flex items-center justify-between text-slate-700 hover:text-[#176B87] font-medium transition"
                    >
                      <span>
                        <span className="font-mono text-xs text-slate-400 mr-2">
                          {item.number}.
                        </span>
                        {item.name}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Conversion CTA */}
      <section className="bg-[#101B2D] text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Planning a software, ERP, or integration project in {region.shortLabel}?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Share your operational goals or run our 5-step Scope Estimator to receive a structured
            architecture roadmap from our engineering team.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
            <Link
              href={`/project-enquiry?country=${encodeURIComponent(region.defaultCountryHint)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/scope-estimator"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white hover:border-slate-400 transition whitespace-nowrap"
            >
              <span>Launch Scope Estimator</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
