import React, { useState } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BlueprintTopologyDiagram } from '../components/BlueprintTopologyDiagram';
import { NotFoundPage } from './NotFoundPage';
import { trackEvent } from '../utils/analytics';
import { getIndustryBySlug, KARNEXUS_INDUSTRIES } from '../config/industries';
import { getBlueprintById, getInsightBySlug } from '../config/workAndInsights';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Layers,
} from 'lucide-react';

interface IndustryDetailPageProps {
  slug: string;
}

export const IndustryDetailPage: React.FC<IndustryDetailPageProps> = ({ slug }) => {
  const industry = getIndustryBySlug(slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!industry) {
    return <NotFoundPage />;
  }

  const blueprints = industry.recommendedBlueprintIds
    .map((id) => getBlueprintById(id))
    .filter((bp): bp is NonNullable<typeof bp> => Boolean(bp));

  const primaryBlueprint = blueprints[0];

  const relatedInsights = industry.recommendedInsightSlugs
    .map((s) => getInsightBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const otherSectors = KARNEXUS_INDUSTRIES.filter((item) => item.id !== industry.id);

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />

          <div className="max-w-4xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              Industry Solution · Sector {industry.number} · {industry.name}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              {industry.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {industry.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={`/scope-estimator?sector=${industry.id}&goal=${industry.estimatorGoal}`}
                onClick={() =>
                  trackEvent('service_cta_click', {
                    category: industry.name,
                    cta_label: `Estimate ${industry.name} Scope`,
                    source_page: industry.path,
                    destination: '/scope-estimator',
                  })
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
              >
                <span>Estimate {industry.name} Scope</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={`/project-enquiry?category=${encodeURIComponent(industry.recommendedServiceLabel)}`}
                onClick={() =>
                  trackEvent('service_cta_click', {
                    category: industry.name,
                    cta_label: 'Discuss a Project',
                    source_page: industry.path,
                    destination: '/project-enquiry',
                  })
                }
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white hover:border-slate-400 transition whitespace-nowrap"
              >
                <span>Discuss a Project</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Bottlenecks vs Karnexus Architecture */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Operational Alignment
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Eliminating Core Bottlenecks in {industry.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA]/75 p-7 space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#101B2D]">
                Common Operational Bottlenecks
              </h3>
              <ul className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {industry.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 text-slate-400 shrink-0 mt-1" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#176B87]/25 bg-[#176B87]/[0.03] p-7 space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#176B87]">
                Karnexus Engineering Approach
              </h3>
              <ul className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {industry.solutions.map((solution) => (
                  <li key={solution} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-1" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules & Integration Touchpoints */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-2.5">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                System Building Blocks
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                Core Modules Engineered for {industry.name}
              </h2>
            </div>

            <Link
              href={industry.recommendedServicePath}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>Explore {industry.recommendedServiceLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {industry.coreModules.map((mod, idx) => (
              <div
                key={mod.title}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-3"
              >
                <div className="font-mono text-xs font-semibold text-[#176B87]">
                  0{idx + 1}.
                </div>
                <h3 className="font-display text-lg font-bold text-[#101B2D]">{mod.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>
              </div>
            ))}
          </div>

          {/* Integration Touchpoints */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500">
              Typical Integration Touchpoints
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm text-slate-700">
              {industry.integrationTouchpoints.map((point) => (
                <div key={point} className="flex items-start gap-2">
                  <Layers className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Reference Architecture Blueprint */}
      {primaryBlueprint && (
        <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-2.5">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                  Reference Solution Blueprint · {primaryBlueprint.code}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                  {primaryBlueprint.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {primaryBlueprint.architecturalApproach}
                </p>
              </div>

              <Link
                href={`/scope-estimator?blueprint=${primaryBlueprint.id}&sector=${industry.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
              >
                <span>Estimate Similar Architecture</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <BlueprintTopologyDiagram blueprint={primaryBlueprint} />
          </div>
        </section>
      )}

      {/* Sector FAQs & Related Insights */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sector FAQs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Technical &amp; Commercial Questions
              </div>
              <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                {industry.name} Engineering FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {industry.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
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
                      <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Insights & Other Sectors */}
          <div className="lg:col-span-5 space-y-6">
            {relatedInsights.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Related Architectural Guides</span>
                </div>
                <div className="space-y-4">
                  {relatedInsights.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/insights/${guide.slug}`}
                      className="block group rounded-lg border border-slate-200/80 bg-[#F4F7FA]/60 p-4 hover:border-[#176B87]/50 hover:bg-white transition space-y-1.5"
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
              <div className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Other Industry Solutions
              </div>
              <ul className="space-y-2.5 text-sm">
                {otherSectors.map((sector) => (
                  <li key={sector.id}>
                    <Link
                      href={sector.path}
                      className="flex items-center justify-between text-slate-700 hover:text-[#176B87] font-medium transition"
                    >
                      <span>
                        <span className="font-mono text-xs text-slate-400 mr-2">
                          {sector.number}.
                        </span>
                        {sector.name}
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

      {/* Bottom Conversion Band */}
      <section className="bg-[#101B2D] text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Ready to modernize your {industry.name.toLowerCase()} operations?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Run our 5-step Scope Estimator for an immediate architectural brief or speak directly
            with our ERP and software engineers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
            <Link
              href={`/scope-estimator?sector=${industry.id}&goal=${industry.estimatorGoal}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
            >
              <span>Launch Scope Estimator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/project-enquiry"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white hover:border-slate-400 transition whitespace-nowrap"
            >
              <span>Discuss a Project</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
