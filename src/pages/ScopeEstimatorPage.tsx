import React, { useEffect, useMemo, useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';
import { getBlueprintById, getInsightBySlug } from '../config/workAndInsights';
import {
  DEFAULT_ESTIMATOR_ANSWERS,
  EstimatorIntegrationId,
  GOAL_OPTIONS,
  INTEGRATION_OPTIONS,
  PLATFORM_OPTIONS,
  SCALE_OPTIONS,
  SECTOR_OPTIONS,
  ScopeEstimatorAnswers,
  TIMELINE_OPTIONS,
  computeScopeEstimate,
  hasCompleteSharedResult,
  parseEstimatorSeed,
  saveScopeBrief,
  serializeEstimatorShareUrl,
} from '../config/scopeEstimator';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Layers,
  Link2,
  Printer,
  RotateCcw,
} from 'lucide-react';

const STEPS = [
  { id: 0, label: 'Initiative & Sector', shortLabel: '01. Goal' },
  { id: 1, label: 'Scale & Complexity', shortLabel: '02. Scale' },
  { id: 2, label: 'System Integrations', shortLabel: '03. Integrations' },
  { id: 3, label: 'Platform & ERP Track', shortLabel: '04. Platform' },
  { id: 4, label: 'Target Timeline', shortLabel: '05. Timeline' },
];

export const ScopeEstimatorPage: React.FC = () => {
  const { currentSearch, navigate } = useRouter();
  const initialSearch = typeof window !== 'undefined' ? window.location.search : '';
  const [step, setStep] = useState<number>(0);
  const [showResult, setShowResult] = useState<boolean>(() =>
    hasCompleteSharedResult(initialSearch)
  );
  const [copied, setCopied] = useState<boolean>(false);
  const [linkCopied, setLinkCopied] = useState<boolean>(false);
  const [answers, setAnswers] = useState<ScopeEstimatorAnswers>(() => ({
    ...DEFAULT_ESTIMATOR_ANSWERS,
    ...parseEstimatorSeed(initialSearch),
  }));

  useEffect(() => {
    const seed = parseEstimatorSeed(currentSearch);
    if (Object.keys(seed).length > 0) {
      setAnswers((prev) => ({ ...prev, ...seed }));
    }
    if (hasCompleteSharedResult(currentSearch)) {
      setShowResult(true);
    }
  }, [currentSearch]);

  const estimate = useMemo(() => computeScopeEstimate(answers), [answers]);
  const recommendedBlueprint = getBlueprintById(estimate.recommendedBlueprintId);
  const recommendedInsight = getInsightBySlug(estimate.recommendedInsightSlug);

  const canAdvance = (): boolean => {
    if (step === 0) return Boolean(answers.goal && answers.sector);
    if (step === 1) return Boolean(answers.scale);
    if (step === 2) return true; // Integrations are optional
    if (step === 3) return Boolean(answers.platformPreference);
    if (step === 4) return Boolean(answers.timeline);
    return false;
  };

  const toggleIntegration = (id: EstimatorIntegrationId) => {
    setAnswers((prev) => {
      const exists = prev.integrations.includes(id);
      return {
        ...prev,
        integrations: exists
          ? prev.integrations.filter((item) => item !== id)
          : [...prev.integrations, id],
      };
    });
  };

  const handleComplete = () => {
    setShowResult(true);
    trackEvent('resource_download', {
      resource_slug: 'project-scope-estimator',
      category: estimate.enquiryCategory,
      source_page: '/scope-estimator',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCarryToEnquiry = () => {
    saveScopeBrief(estimate);
    trackEvent('service_cta_click', {
      category: estimate.enquiryCategory,
      cta_label: 'Carry Scope to Project Enquiry',
      source_page: '/scope-estimator',
      destination: '/project-enquiry',
    });

    const params = new URLSearchParams({
      category: estimate.enquiryCategory,
      timeline: estimate.enquiryTimelineValue,
      source: 'scope-estimator',
    });
    navigate(`/project-enquiry?${params.toString()}`);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(estimate.briefSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyShareLink = async () => {
    const shareUrl = serializeEstimatorShareUrl(
      answers,
      typeof window !== 'undefined' ? window.location.origin : 'https://karnexus.com'
    );
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2600);
    } catch {
      setLinkCopied(false);
    }
    trackEvent('resource_download', {
      resource_slug: 'scope-brief-share-link',
      category: estimate.enquiryCategory,
      source_page: '/scope-estimator',
    });
  };

  const handlePrintPdfBrief = () => {
    const previousTitle = document.title;
    document.title = `Karnexus-Scope-Brief-${estimate.enquiryCategory.replace(/[^a-z0-9]+/gi, '-')}`;
    trackEvent('resource_download', {
      resource_slug: 'scope-brief-pdf-print',
      category: estimate.enquiryCategory,
      source_page: '/scope-estimator',
    });
    const restoreTitle = () => {
      document.title = previousTitle;
      window.removeEventListener('afterprint', restoreTitle);
    };
    window.addEventListener('afterprint', restoreTitle);
    window.print();
    setTimeout(restoreTitle, 1500);
  };

  const handleReset = () => {
    setAnswers(DEFAULT_ESTIMATOR_ANSWERS);
    setStep(0);
    setShowResult(false);
    setCopied(false);
    setLinkCopied(false);
  };

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="knx-no-print bg-[#101B2D] text-white border-b border-[#243551] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              Interactive Engineering Triage · 5 Decisions
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              Project Scope &amp; Architecture Estimator
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Answer five operational questions to receive a structured architecture recommendation,
              Custom vs. Odoo guidance, phased delivery roadmap, and a ready-to-send project brief.
            </p>
          </div>
        </div>
      </section>

      {/* Main Estimator Workspace */}
      <section className="bg-[#F4F7FA] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!showResult ? (
            <div className="mx-auto max-w-4xl space-y-8">
              {/* Stepper Progress Bar */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#176B87] tabular-nums">
                    Step {step + 1} of {STEPS.length} · {STEPS[step].label}
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {Math.round(((step + 1) / STEPS.length) * 100)}% complete
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[#176B87] transition-all duration-200"
                    style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                  />
                </div>

                <nav
                  aria-label="Scope Estimator steps"
                  className="hidden sm:grid grid-cols-5 gap-2 pt-1"
                >
                  {STEPS.map((s) => {
                    const isCurrent = s.id === step;
                    const isCompleted = s.id < step;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        disabled={s.id > step}
                        onClick={() => s.id <= step && setStep(s.id)}
                        aria-current={isCurrent ? 'step' : undefined}
                        className={`rounded-lg px-2.5 py-2 text-left font-mono text-[11px] transition whitespace-nowrap truncate ${
                          isCurrent
                            ? 'bg-[#101B2D] text-white font-semibold'
                            : isCompleted
                              ? 'bg-[#F4F7FA] text-[#176B87] hover:bg-slate-200/70'
                              : 'text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {s.shortLabel}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Active Step Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-7">
                {step === 0 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                        What are you planning to build, modernize, or integrate?
                      </h2>
                      <p className="text-sm text-slate-600">
                        Select the primary engineering track that best describes your project.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                      {GOAL_OPTIONS.map((option) => {
                        const selected = answers.goal === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, goal: option.id }))
                            }
                            className={`rounded-xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] ${
                              selected
                                ? 'border-[#176B87] bg-[#176B87]/[0.05]'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-[#F4F7FA]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] text-[#176B87]">
                                {option.meta}
                              </span>
                              {selected && (
                                <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0" />
                              )}
                            </div>
                            <div className="mt-1.5 font-display text-base font-bold text-[#101B2D]">
                              {option.label}
                            </div>
                            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {option.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-slate-200 space-y-3">
                      <label
                        htmlFor="estimator-sector"
                        className="block font-display text-sm font-bold text-[#101B2D]"
                      >
                        Primary Industry Sector
                      </label>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {SECTOR_OPTIONS.map((sector) => {
                          const selected = answers.sector === sector.id;
                          return (
                            <button
                              key={sector.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                setAnswers((prev) => ({ ...prev, sector: sector.id }))
                              }
                              className={`rounded-lg border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] ${
                                selected
                                  ? 'border-[#176B87] bg-[#101B2D] text-white'
                                  : 'border-slate-200 bg-[#F4F7FA]/60 text-[#101B2D] hover:border-slate-300'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold">{sector.label}</span>
                                {selected && <Check className="h-3.5 w-3.5 text-[#38B6A5] shrink-0" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                        What is the operational scale of your workflows?
                      </h2>
                      <p className="text-sm text-slate-600">
                        User footprint, entity count, and approval complexity shape database design,
                        licensing economics, and rollout phasing.
                      </p>
                    </div>

                    <div className="space-y-3.5">
                      {SCALE_OPTIONS.map((option) => {
                        const selected = answers.scale === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, scale: option.id }))
                            }
                            className={`w-full rounded-xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] ${
                              selected
                                ? 'border-[#176B87] bg-[#176B87]/[0.05]'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-[#F4F7FA]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div>
                                <div className="font-mono text-[11px] text-[#176B87]">
                                  {option.meta}
                                </div>
                                <div className="mt-1 font-display text-lg font-bold text-[#101B2D]">
                                  {option.label}
                                </div>
                                <p className="mt-1 text-sm text-slate-600">{option.subtitle}</p>
                              </div>
                              {selected && (
                                <CheckCircle2 className="h-5 w-5 text-[#176B87] shrink-0" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                        Which external systems need to connect with this project?
                      </h2>
                      <p className="text-sm text-slate-600">
                        Select all integrations that apply, or continue directly if this is a
                        standalone application.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                      {INTEGRATION_OPTIONS.map((option) => {
                        const selected = answers.integrations.includes(option.id);
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleIntegration(option.id)}
                            className={`rounded-xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] ${
                              selected
                                ? 'border-[#176B87] bg-[#176B87]/[0.05]'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-[#F4F7FA]/50'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="font-display text-base font-bold text-[#101B2D]">
                                {option.label}
                              </div>
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                  selected
                                    ? 'border-[#176B87] bg-[#176B87] text-white'
                                    : 'border-slate-300 bg-white'
                                }`}
                                aria-hidden="true"
                              >
                                {selected && <Check className="h-3.5 w-3.5" />}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {option.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                        Do you have a platform or ERP architecture preference?
                      </h2>
                      <p className="text-sm text-slate-600">
                        We engineer custom Python/React platforms, upgrade-safe Odoo implementations,
                        and hybrid architectures combining both.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                      {PLATFORM_OPTIONS.map((option) => {
                        const selected = answers.platformPreference === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                platformPreference: option.id,
                              }))
                            }
                            className={`rounded-xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] ${
                              selected
                                ? 'border-[#176B87] bg-[#176B87]/[0.05]'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-[#F4F7FA]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] text-[#176B87]">
                                {option.meta}
                              </span>
                              {selected && (
                                <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0" />
                              )}
                            </div>
                            <div className="mt-1.5 font-display text-base font-bold text-[#101B2D]">
                              {option.label}
                            </div>
                            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {option.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                        What is your target launch or engagement timeline?
                      </h2>
                      <p className="text-sm text-slate-600">
                        This helps calibrate milestone phasing and engineering pod sizing.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                      {TIMELINE_OPTIONS.map((option) => {
                        const selected = answers.timeline === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, timeline: option.id }))
                            }
                            className={`rounded-xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] ${
                              selected
                                ? 'border-[#176B87] bg-[#176B87]/[0.05]'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-[#F4F7FA]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] text-[#176B87]">
                                {option.meta}
                              </span>
                              {selected && (
                                <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0" />
                              )}
                            </div>
                            <div className="mt-1.5 font-display text-base font-bold text-[#101B2D]">
                              {option.label}
                            </div>
                            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {option.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition whitespace-nowrap ${
                      step === 0
                        ? 'border-slate-200 text-slate-400 cursor-not-allowed'
                        : 'border-slate-300 bg-white text-[#101B2D] hover:border-[#176B87] hover:text-[#176B87]'
                    }`}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>

                  {step < STEPS.length - 1 ? (
                    <button
                      type="button"
                      disabled={!canAdvance()}
                      onClick={() => setStep((s) => s + 1)}
                      className={`inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold transition whitespace-nowrap ${
                        canAdvance()
                          ? 'bg-[#101B2D] text-white hover:bg-[#176B87]'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAdvance()}
                      onClick={handleComplete}
                      className={`inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold transition whitespace-nowrap ${
                        canAdvance()
                          ? 'bg-[#176B87] text-white hover:bg-[#1D7F9F]'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <span>Generate Architecture Brief</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Executive Engineering Scope Brief Output */
            <div className="space-y-6">
              {/* Branded Print-Only Executive Letterhead */}
              <div className="hidden print:block border-b-2 border-[#101B2D] pb-4 mb-4">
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
                    <div>Executive Scope &amp; Architecture Brief</div>
                    <div>https://karnexus.com/scope-estimator · contact@karnexus.com</div>
                  </div>
                </div>
              </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Primary Brief Column */}
              <div className="lg:col-span-8 space-y-6">
                <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-9 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-500">
                    <span className="font-semibold uppercase tracking-[0.14em] text-[#176B87]">
                      Recommended Engineering Architecture
                    </span>
                    <span>{estimate.enquiryCategory}</span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D] leading-tight text-balance">
                      {estimate.recommendedTrack}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[68ch]">
                      {estimate.trackSummary}
                    </p>
                  </div>

                  {/* Platform Guidance */}
                  <div className="rounded-xl border border-slate-200 bg-[#F4F7FA]/80 p-5 space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87]">
                      <Compass className="h-4 w-4 shrink-0" />
                      <span>Platform &amp; ERP Guidance</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#101B2D]">
                      {estimate.platformGuidanceTitle}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {estimate.platformGuidanceBody}
                    </p>
                  </div>

                  {/* 3-Phase Delivery Roadmap */}
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#101B2D]">
                        Suggested Phased Delivery Roadmap
                      </h3>
                      <span className="font-mono text-xs text-[#176B87] font-semibold">
                        {estimate.indicativeDuration}
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {estimate.phases.map((p) => (
                        <div
                          key={p.phase}
                          className="rounded-lg border border-slate-200 bg-white p-5 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-xs font-bold text-[#176B87]">
                                {p.phase}
                              </span>
                              <span className="font-display text-base font-bold text-[#101B2D]">
                                {p.title}
                              </span>
                            </div>
                            <span className="font-mono text-xs text-slate-500 tabular-nums">
                              {p.duration}
                            </span>
                          </div>
                          <ul className="space-y-1.5 text-sm text-slate-600">
                            {p.deliverables.map((del) => (
                              <li key={del} className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Matching Blueprint & Insight Guide */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {recommendedBlueprint && (
                    <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#176B87]">
                          <Layers className="h-3.5 w-3.5" />
                          <span>Matching Blueprint · {recommendedBlueprint.code}</span>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#101B2D]">
                          {recommendedBlueprint.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {recommendedBlueprint.architecturalApproach}
                        </p>
                      </div>
                      <Link
                        href="/work/solution-blueprints"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                      >
                        <span>Inspect Interactive Topology</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}

                  {recommendedInsight && (
                    <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#176B87]">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Recommended Reading · {recommendedInsight.readTime}</span>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#101B2D]">
                          {recommendedInsight.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {recommendedInsight.summary}
                        </p>
                      </div>
                      <Link
                        href={`/insights/${recommendedInsight.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              {/* Sticky Conversion & Action Sidebar */}
              <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                <div className="knx-no-print rounded-xl border border-[#243551] bg-[#101B2D] p-6 text-white space-y-5">
                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38B6A5]">
                      Ready for Technical Review
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Turn This Brief Into a Concrete Plan
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Carry your selections directly into our Project Enquiry form, print an
                      executive PDF, or share this exact recommendation link with your team.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={handleCarryToEnquiry}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#176B87] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
                    >
                      <span>Carry Scope to Project Enquiry</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handlePrintPdfBrief}
                        className="flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-3.5 py-2.5 text-xs font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition whitespace-nowrap"
                      >
                        <Printer className="h-3.5 w-3.5 text-[#38B6A5]" />
                        <span>Print / Save PDF</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyShareLink}
                        className="flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-3.5 py-2.5 text-xs font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition whitespace-nowrap"
                      >
                        {linkCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#38B6A5]" />
                            <span>Share Link Copied</span>
                          </>
                        ) : (
                          <>
                            <Link2 className="h-3.5 w-3.5 text-[#38B6A5]" />
                            <span>Copy Share Link</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-xs font-semibold text-slate-300 hover:border-slate-500 hover:text-white transition whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#38B6A5]" />
                          <span>Brief Text Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Plain-Text Summary</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-[#243551] flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setShowResult(false)}
                      className="text-slate-300 hover:text-white transition font-medium"
                    >
                      &larr; Adjust Answers
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Start Over</span>
                    </button>
                  </div>
                </div>

                {/* Team Pod & Recommended Stack Card */}
                <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Suggested Engineering Pod
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                      {estimate.teamComposition.map((role) => (
                        <li key={role} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                          <span>{role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Core Technology Stack
                    </div>
                    <p className="font-mono text-xs text-[#101B2D] leading-relaxed">
                      {estimate.recommendedStack.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <Link
                      href={estimate.recommendedServicePath}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                    >
                      <span>Explore {estimate.recommendedServiceLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
