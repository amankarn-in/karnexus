import React from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NotFoundPage } from './NotFoundPage';
import { trackEvent } from '../utils/analytics';
import { getInsightBySlug, KARNEXUS_INSIGHTS, InsightItem } from '../config/workAndInsights';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Compass } from 'lucide-react';

interface InsightDetailPageProps {
  slug: string;
}

function formatIsoDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export const InsightDetailPage: React.FC<InsightDetailPageProps> = ({ slug }) => {
  const insight = getInsightBySlug(slug);

  if (!insight) {
    return <NotFoundPage />;
  }

  const sections = insight.sections || [];
  const relatedItems: InsightItem[] = (insight.relatedSlugs || [])
    .map((relSlug) => getInsightBySlug(relSlug))
    .filter((item): item is InsightItem => Boolean(item));

  const fallbackRelated =
    relatedItems.length >= 2
      ? relatedItems
      : KARNEXUS_INSIGHTS.filter(
          (item) => item.slug !== insight.slug && !relatedItems.some((r) => r.slug === item.slug)
        ).slice(0, 3 - relatedItems.length);

  const recommendedArticles = [...relatedItems, ...fallbackRelated].slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Editorial Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />

          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-300">
              <span className="font-semibold uppercase tracking-[0.14em] text-[#38B6A5]">
                {insight.categoryLabel}
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>{insight.readTime}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>Updated {formatIsoDate(insight.updatedDate)}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>For {insight.audience}</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              {insight.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {insight.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Main Editorial Reading Grid */}
      <section className="bg-[#F4F7FA] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Primary Reading Column (65-72ch comfortable editorial measure) */}
            <article className="lg:col-span-8 space-y-8">
              {/* Executive Key Takeaways */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                  <BookOpen className="h-4 w-4" />
                  <span>Key Architectural Takeaways</span>
                </div>
                <ul className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {insight.keyTakeaways.map((takeaway) => (
                    <li key={takeaway} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-1" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Long-form Article Body */}
              <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-10 space-y-10">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 space-y-4 max-w-[68ch]"
                  >
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#101B2D] tracking-tight leading-snug">
                      {section.heading}
                    </h2>
                    <p className="text-[15px] sm:text-base text-slate-700 leading-[1.78]">
                      {section.body}
                    </p>
                    {section.checklist && section.checklist.length > 0 && (
                      <ul className="pt-2 space-y-2.5 text-sm sm:text-[15px] text-slate-700">
                        {section.checklist.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-1" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {/* Author & Back Navigation Footer */}
                <div className="pt-8 border-t border-slate-200 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="font-display text-sm font-bold text-[#101B2D]">
                      Karnexus Software Engineering Team
                    </div>
                    <p className="text-xs text-slate-500">
                      Published {formatIsoDate(insight.publishedDate)} · Reviewed for enterprise
                      delivery accuracy
                    </p>
                  </div>

                  <Link
                    href="/insights"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>All Insights &amp; Guides</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Sticky Architectural Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Section Jump Navigation */}
              {sections.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-500">
                    <Compass className="h-3.5 w-3.5 text-[#176B87]" />
                    <span>In This Guide</span>
                  </div>
                  <nav aria-label="Article sections">
                    <ul className="space-y-2.5 text-sm">
                      {sections.map((section) => (
                        <li key={section.id}>
                          <Link
                            href={`/insights/${insight.slug}#${section.id}`}
                            className="block text-slate-600 hover:text-[#176B87] transition leading-snug"
                          >
                            {section.heading}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}

              {/* Contextual Service Conversion Card */}
              <div className="rounded-xl border border-[#243551] bg-[#101B2D] p-6 text-white space-y-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38B6A5]">
                  Related Engineering Service
                </div>
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {insight.relatedServiceLabel}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Planning a system build, ERP modernization, or API integration? Speak directly
                  with our engineers to review architecture and phasing.
                </p>
                <div className="space-y-2.5 pt-1">
                  <Link
                    href={insight.relatedServicePath}
                    onClick={() =>
                      trackEvent('service_cta_click', {
                        category: insight.relatedServiceLabel,
                        cta_label: 'Explore Service Architecture',
                        source_page: `/insights/${insight.slug}`,
                        destination: insight.relatedServicePath,
                      })
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#176B87] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/project-enquiry"
                    onClick={() =>
                      trackEvent('service_cta_click', {
                        category: insight.relatedServiceLabel,
                        cta_label: 'Discuss a Project',
                        source_page: `/insights/${insight.slug}`,
                        destination: '/project-enquiry',
                      })
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-[#38B6A5] hover:text-white transition whitespace-nowrap"
                  >
                    <span>Discuss a Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="bg-white border-t border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Continue Reading
              </div>
              <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                Related Technical &amp; Business Guides
              </h2>
            </div>

            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>View All 10 Guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {recommendedArticles.map((related) => (
              <Link
                key={related.slug}
                href={`/insights/${related.slug}`}
                onClick={() =>
                  trackEvent('resource_download', {
                    resource_slug: related.slug,
                    category: related.categoryLabel,
                    source_page: `/insights/${insight.slug}`,
                    destination: `/insights/${related.slug}`,
                  })
                }
                className="group rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 flex flex-col justify-between space-y-4 transition hover:border-[#176B87]/50 hover:bg-white"
              >
                <div className="space-y-2.5">
                  <div className="font-mono text-[11px] text-slate-500">
                    <span className="font-semibold text-[#176B87]">{related.categoryLabel}</span>
                    <span className="px-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{related.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#101B2D] group-hover:text-[#176B87] transition leading-snug">
                    {related.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {related.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] group-hover:text-[#101B2D] transition">
                  <span>Read Full Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
