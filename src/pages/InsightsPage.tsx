import React, { useState, useEffect } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';
import {
  KARNEXUS_INSIGHTS,
  EXTERNAL_TECHNICAL_GUIDES,
  InsightCategory,
} from '../config/workAndInsights';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';

interface InsightsPageProps {
  initialFilter?: 'all' | InsightCategory;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ initialFilter = 'all' }) => {
  const [filter, setFilter] = useState<'all' | InsightCategory>(initialFilter);

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  const technicalCount = KARNEXUS_INSIGHTS.filter((i) => i.category === 'technical-guide').length;
  const businessCount = KARNEXUS_INSIGHTS.filter((i) => i.category === 'business-guide').length;

  const visibleItems =
    filter === 'all' || filter === 'article'
      ? KARNEXUS_INSIGHTS
      : KARNEXUS_INSIGHTS.filter((item) => item.category === filter);

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              Karnexus Insights · Articles, Technical &amp; Business Guides
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              Practical Engineering Guides for Business &amp; Technical Leaders
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Ten standalone architectural guides covering custom ERP strategy, CRM-ERP
              synchronization, Django vs FastAPI selection, webhook resilience, SaaS planning, and
              safe legacy software modernization.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs & 10-Article Authority Library */}
      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div
            className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6"
            role="tablist"
            aria-label="Filter insights by category"
          >
            {(
              [
                { id: 'all', label: `All Articles & Guides (${KARNEXUS_INSIGHTS.length})` },
                { id: 'technical-guide', label: `Technical Guides (${technicalCount})` },
                { id: 'business-guide', label: `Business Guides (${businessCount})` },
              ] as { id: 'all' | InsightCategory; label: string }[]
            ).map((tab) => {
              const isSelected =
                filter === tab.id || (filter === 'article' && tab.id === 'all');
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#101B2D] text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#176B87]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {visibleItems.map((item) => (
              <article
                key={item.slug}
                className="rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between space-y-6 transition hover:border-[#176B87]/50"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-500">
                    <span className="font-semibold text-[#176B87]">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>For {item.audience}</span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#101B2D] leading-snug">
                    <Link
                      href={`/insights/${item.slug}`}
                      onClick={() =>
                        trackEvent('resource_download', {
                          resource_slug: item.slug,
                          category: item.categoryLabel,
                          source_page: '/insights',
                          destination: `/insights/${item.slug}`,
                        })
                      }
                      className="hover:text-[#176B87] transition"
                    >
                      {item.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Key Takeaways */}
                  <div className="rounded-lg border border-slate-200/80 bg-[#F4F7FA]/75 p-4 space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Key Takeaways
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {item.keyTakeaways.map((takeaway) => (
                        <li key={takeaway} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#176B87] shrink-0 mt-0.5" />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href={`/insights/${item.slug}`}
                    onClick={() =>
                      trackEvent('resource_download', {
                        resource_slug: item.slug,
                        category: item.categoryLabel,
                        source_page: '/insights',
                        destination: `/insights/${item.slug}`,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#176B87] transition whitespace-nowrap"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read Full Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href={item.relatedServicePath}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                  >
                    <span>{item.relatedServiceLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Dedicated Odoo Reference Handbooks */}
          <div className="pt-8 border-t border-slate-200 space-y-6">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Odoo Reference Handbooks
              </div>
              <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                Dedicated Odoo Architecture &amp; Buyer Resources
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {EXTERNAL_TECHNICAL_GUIDES.map((guide) => (
                <div
                  key={guide.slug}
                  className="rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="font-mono text-xs text-slate-500">
                      <span className="font-semibold text-[#176B87]">{guide.categoryLabel}</span>
                      <span className="px-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{guide.readTime}</span>
                      <span className="px-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>For {guide.audience}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#101B2D] leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{guide.summary}</p>
                    <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                      {guide.keyTakeaways.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#176B87] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80">
                    <Link
                      href={guide.route}
                      onClick={() =>
                        trackEvent('resource_download', {
                          resource_slug: guide.slug,
                          category: guide.categoryLabel,
                          source_page: '/insights',
                          destination: guide.route,
                        })
                      }
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                    >
                      <span>Open Interactive Reference</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#101B2D] text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Have a specific architectural question about your systems?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Talk directly with our software and ERP engineers to evaluate options for your roadmap.
          </p>
          <Link
            href="/project-enquiry"
            className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
