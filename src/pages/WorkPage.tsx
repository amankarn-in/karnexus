import React, { useEffect, useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BlueprintTopologyDiagram } from '../components/BlueprintTopologyDiagram';
import { trackEvent } from '../utils/analytics';
import { SOLUTION_BLUEPRINTS, BlueprintDomain } from '../config/workAndInsights';
import { ArrowRight, Check, CheckCircle2, Layers, Link2, Printer, ShieldCheck } from 'lucide-react';

interface WorkPageProps {
  initialView?: 'all' | 'blueprints' | 'case-studies';
}

type DomainFilter = 'all' | BlueprintDomain;

export const WorkPage: React.FC<WorkPageProps> = ({ initialView = 'all' }) => {
  const { currentSearch } = useRouter();
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [copiedBlueprintId, setCopiedBlueprintId] = useState<string | null>(null);
  const [printingBlueprintId, setPrintingBlueprintId] = useState<string | null>(null);

  useEffect(() => {
    trackEvent('case_study_view', {
      source_page:
        initialView === 'case-studies'
          ? '/work/case-studies'
          : initialView === 'blueprints'
            ? '/work/solution-blueprints'
            : '/work',
      category: initialView,
    });
  }, [initialView]);

  // Support shareable ?blueprint=<id> deep links
  useEffect(() => {
    const params = new URLSearchParams(currentSearch);
    const targetId = params.get('blueprint')?.trim();
    if (!targetId) return;
    const match = SOLUTION_BLUEPRINTS.find((bp) => bp.id === targetId);
    if (!match) return;
    setDomainFilter('all');
    const timer = setTimeout(() => {
      document.getElementById(match.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    return () => clearTimeout(timer);
  }, [currentSearch]);

  const handleCopyBlueprintLink = async (bpId: string, domainLabel: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://karnexus.com';
    const url = `${origin}/work/solution-blueprints?blueprint=${encodeURIComponent(bpId)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedBlueprintId(bpId);
      setTimeout(() => setCopiedBlueprintId((curr) => (curr === bpId ? null : curr)), 2400);
    } catch {
      setCopiedBlueprintId(null);
    }
    trackEvent('resource_download', {
      resource_slug: `blueprint-share-${bpId}`,
      blueprint_id: bpId,
      category: domainLabel,
      source_page: '/work/solution-blueprints',
    });
  };

  const handlePrintBlueprint = (bpId: string, bpCode: string, domainLabel: string) => {
    const previousTitle = document.title;
    document.body.dataset.knxPrintBlueprint = bpId;
    document.title = `Karnexus-Architecture-Blueprint-${bpCode}`;
    setPrintingBlueprintId(bpId);
    trackEvent('resource_download', {
      resource_slug: `blueprint-pdf-${bpId}`,
      blueprint_id: bpId,
      category: domainLabel,
      source_page: '/work/solution-blueprints',
    });

    const cleanup = () => {
      delete document.body.dataset.knxPrintBlueprint;
      document.title = previousTitle;
      setPrintingBlueprintId(null);
      window.removeEventListener('afterprint', cleanup);
    };

    window.addEventListener('afterprint', cleanup);
    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 1500);
    }, 60);
  };

  const filteredBlueprints =
    domainFilter === 'all'
      ? SOLUTION_BLUEPRINTS
      : SOLUTION_BLUEPRINTS.filter((bp) => bp.domain === domainFilter);

  const isCaseStudiesView = initialView === 'case-studies';

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="knx-no-print bg-[#101B2D] text-white border-b border-[#243551] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              {isCaseStudiesView
                ? 'Work · Verified Case Studies'
                : 'Work · Architectural Solution Blueprints'}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              {isCaseStudiesView
                ? 'Client Case Studies & Confidentiality Governance'
                : 'Solution Blueprints & Reference Architectures'}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {isCaseStudiesView
                ? 'Karnexus publishes named client case studies only with explicit written client disclosure permission. Below is our governance policy alongside technical solution blueprints demonstrating how we architect enterprise systems.'
                : 'Representative system architectures showing how Karnexus engineers ERP cores, bi-directional CRM connectors, omnichannel fulfillment syncs, approval governance, and BI data pipelines.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/work/solution-blueprints"
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition whitespace-nowrap ${
                  !isCaseStudiesView
                    ? 'bg-[#176B87] text-white'
                    : 'border border-slate-600 bg-[#16243B] text-slate-200 hover:border-slate-400'
                }`}
              >
                Solution Blueprints ({SOLUTION_BLUEPRINTS.length})
              </Link>
              <Link
                href="/work/case-studies"
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition whitespace-nowrap ${
                  isCaseStudiesView
                    ? 'bg-[#176B87] text-white'
                    : 'border border-slate-600 bg-[#16243B] text-slate-200 hover:border-slate-400'
                }`}
              >
                Case Studies &amp; Disclosure Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Transparency Banner */}
      {isCaseStudiesView && (
        <section className="knx-no-print bg-white border-b border-slate-200 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-7 sm:p-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Client Confidentiality &amp; Evidence Policy</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                  No Fabricated Reviews. No Unapproved Client Disclosures.
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Many enterprise ERP and backend modernization engagements are protected by mutual
                  Non-Disclosure Agreements (NDAs). We publish named case studies only when clients
                  approve public attribution and verified metrics. During technical discovery calls,
                  we walk through relevant architecture patterns and live technical demonstrations
                  under NDA.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  href="/project-enquiry?intent=architecture-walkthrough"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#176B87] transition whitespace-nowrap"
                >
                  <span>Request Architecture Walkthrough</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Solution Blueprints Filter & Grid */}
      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="knx-no-print flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-slate-200 pb-8">
            <div className="max-w-2xl space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Reference Engineering
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                Architectural Solution Blueprints
              </h2>
              <p className="text-sm text-slate-600">
                Explicitly labeled conceptual blueprints illustrating how Karnexus structures
                production software systems.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter blueprints by engineering domain"
            >
              {(
                [
                  { id: 'all', label: 'All Blueprints' },
                  { id: 'erp', label: 'Enterprise ERP' },
                  { id: 'integration', label: 'Integration' },
                  { id: 'automation', label: 'Automation' },
                  { id: 'backend', label: 'Backend & Data' },
                ] as { id: DomainFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={domainFilter === tab.id}
                  onClick={() => setDomainFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap ${
                    domainFilter === tab.id
                      ? 'bg-[#101B2D] text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#176B87]/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Print-Only Karnexus Architecture Brief Header */}
          <div className="hidden print:block border-b-2 border-[#101B2D] pb-4 mb-6">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="font-display text-xl font-extrabold tracking-[0.06em] text-[#101B2D]">
                  KARNEXUS
                </div>
                <div className="text-xs text-slate-600">
                  Engineering Business Systems. Building Connected Enterprises.
                </div>
              </div>
              <div className="text-right font-mono text-[11px] text-slate-600">
                <div>Reference Solution Blueprint Brief</div>
                <div>https://karnexus.com/work/solution-blueprints · contact@karnexus.com</div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {filteredBlueprints.map((bp) => (
              <article
                key={bp.id}
                id={bp.id}
                data-blueprint-card="true"
                data-print-selected={printingBlueprintId === bp.id ? 'true' : 'false'}
                className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-semibold text-[#176B87]">
                      {bp.code} · {bp.domainLabel}
                    </span>
                    <span className="text-slate-500">{bp.classification}</span>
                  </div>

                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2.5 max-w-3xl">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101B2D]">
                        {bp.title}
                      </h3>

                      <div className="space-y-2 text-sm text-slate-600 leading-relaxed">
                        <p>
                          <strong className="text-[#101B2D]">Business Context:</strong>{' '}
                          {bp.businessContext}
                        </p>
                        <p>
                          <strong className="text-[#101B2D]">Architecture:</strong>{' '}
                          {bp.architecturalApproach}
                        </p>
                      </div>
                    </div>

                    <div className="knx-no-print flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handlePrintBlueprint(bp.id, bp.code, bp.domainLabel)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F7FA] px-3 py-2 text-xs font-semibold text-[#101B2D] hover:border-[#176B87] hover:text-[#176B87] transition whitespace-nowrap"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>Print PDF</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyBlueprintLink(bp.id, bp.domainLabel)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F7FA] px-3 py-2 text-xs font-semibold text-[#101B2D] hover:border-[#176B87] hover:text-[#176B87] transition whitespace-nowrap"
                      >
                        {copiedBlueprintId === bp.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#176B87]" />
                            <span>Link Copied</span>
                          </>
                        ) : (
                          <>
                            <Link2 className="h-3.5 w-3.5" />
                            <span>Share Link</span>
                          </>
                        )}
                      </button>

                      <Link
                        href={`/scope-estimator?blueprint=${bp.id}`}
                        onClick={() =>
                          trackEvent('service_cta_click', {
                            category: bp.domainLabel,
                            blueprint_id: bp.id,
                            cta_label: 'Estimate Similar Architecture',
                            source_page: '/work/solution-blueprints',
                            destination: '/scope-estimator',
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#176B87] transition whitespace-nowrap"
                      >
                        <span>Estimate Similar</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Interactive 4-Tier Architecture Topology Diagram */}
                  <div className="pt-2">
                    <BlueprintTopologyDiagram blueprint={bp} compact />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div className="rounded-lg border border-slate-200 bg-[#F4F7FA]/70 p-4 space-y-2">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Key Building Blocks
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {bp.components.map((comp) => (
                          <li key={comp} className="flex items-start gap-1.5">
                            <Layers className="h-3.5 w-3.5 text-[#176B87] shrink-0 mt-0.5" />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg border border-[#176B87]/20 bg-[#176B87]/[0.03] p-4 space-y-2">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#176B87]">
                        Target Outcomes
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {bp.operationalValue.map((val) => (
                          <li key={val} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#176B87] shrink-0 mt-0.5" />
                            <span>{val}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-slate-500">
                    {bp.technologies.join(' · ')}
                  </span>
                  <Link
                    href={bp.relatedServicePath}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
                  >
                    <span>Explore Related Practice</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="knx-no-print bg-[#101B2D] text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Need a tailored architecture blueprint for your systems?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Share your operational requirements and existing technology landscape. Our team will
            outline a practical implementation roadmap.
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
