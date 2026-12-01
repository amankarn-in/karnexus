import React, { useMemo, useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import {
  calculateErpTco,
  DEFAULT_TCO_INPUT,
  formatUsd,
  saveTcoBrief,
  TCO_COMPLEXITY_OPTIONS,
  TCO_ENTERPRISE_RATES,
  TCO_GROWTH_OPTIONS,
  TCO_HOSTING_OPTIONS,
  TCO_USER_PRESETS,
  TcoComplexity,
  TcoEnterpriseRate,
  TcoGrowthRate,
  TcoHostingMode,
  TcoInput,
} from '../config/erpTcoCalculator';
import { trackEvent } from '../utils/analytics';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  Info,
  RotateCcw,
  Users,
} from 'lucide-react';

export const ErpTcoCalculator: React.FC = () => {
  const { navigate } = useRouter();
  const [input, setInput] = useState<TcoInput>(DEFAULT_TCO_INPUT);

  const result = useMemo(() => calculateErpTco(input), [input]);

  const handleOpenEnquiry = () => {
    saveTcoBrief(result);
    trackEvent('service_cta_click', {
      category: result.enquiryCategory,
      source_page: '/odoo-editions-and-hosting',
      destination: '/project-enquiry',
      cta_label: `tco_calculator:${result.recommendedId}`,
    });
    const params = new URLSearchParams({
      source: 'tco-calculator',
      category: result.enquiryCategory,
    });
    navigate(`/project-enquiry?${params.toString()}`);
  };

  return (
    <div className="space-y-8">
      {/* Interactive Controls Panel */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Interactive 36-Month Ownership Model</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#101B2D] sm:text-2xl">
              Model Your Team Scale, Licensing &amp; Hosting Trade-Offs
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setInput(DEFAULT_TCO_INPUT)}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#176B87] hover:text-[#101B2D] transition"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Baseline</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Users Slider & Growth */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="tco-users-slider"
                  className="text-xs font-semibold uppercase tracking-wider text-[#101B2D] flex items-center gap-2"
                >
                  <Users className="h-4 w-4 text-[#176B87]" aria-hidden="true" />
                  <span>Active Operational Users (Year 1)</span>
                </label>
                <div className="font-mono text-lg font-bold text-[#101B2D] tabular-nums">
                  {input.initialUsers}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    → {result.year3Users} by Yr 3
                  </span>
                </div>
              </div>

              <input
                id="tco-users-slider"
                type="range"
                min={10}
                max={300}
                step={5}
                value={input.initialUsers}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    initialUsers: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#176B87] cursor-pointer"
                aria-valuemin={10}
                aria-valuemax={300}
                aria-valuenow={input.initialUsers}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-slate-500">Quick presets:</span>
                <div className="flex flex-wrap gap-1.5">
                  {TCO_USER_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setInput((prev) => ({ ...prev, initialUsers: preset }))}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums transition ${
                        input.initialUsers === preset
                          ? 'border-[#101B2D] bg-[#101B2D] text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-[#176B87]'
                      }`}
                    >
                      {preset} users
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Annual User Growth */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Projected Annual Team Growth
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TCO_GROWTH_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      setInput((prev) => ({
                        ...prev,
                        annualGrowthPct: opt.value as TcoGrowthRate,
                      }))
                    }
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold tabular-nums transition ${
                      input.annualGrowthPct === opt.value
                        ? 'border-[#176B87] bg-[#176B87] text-white'
                        : 'border-slate-200 bg-[#F4F7FA] text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Regional Enterprise License Rate */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Odoo Enterprise Per-User License Benchmark (Editable)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {TCO_ENTERPRISE_RATES.map((rate) => (
                  <button
                    key={rate.value}
                    type="button"
                    onClick={() =>
                      setInput((prev) => ({
                        ...prev,
                        enterpriseLicenseUsdPerUserMo: rate.value as TcoEnterpriseRate,
                      }))
                    }
                    className={`rounded-lg border p-2.5 text-left transition ${
                      input.enterpriseLicenseUsdPerUserMo === rate.value
                        ? 'border-[#176B87] bg-[#176B87]/[0.08] text-[#101B2D]'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold tabular-nums text-[#101B2D]">
                      {rate.label}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{rate.regionHint}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Workflow Complexity & Hosting Mode */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Workflow &amp; Customization Intensity
              </span>
              <div className="space-y-2">
                {TCO_COMPLEXITY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      setInput((prev) => ({
                        ...prev,
                        complexity: opt.value as TcoComplexity,
                      }))
                    }
                    className={`flex w-full items-start justify-between gap-3 rounded-lg border p-3.5 text-left transition ${
                      input.complexity === opt.value
                        ? 'border-[#176B87] bg-[#176B87]/[0.08]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-[#101B2D]">{opt.label}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{opt.hint}</div>
                    </div>
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        input.complexity === opt.value
                          ? 'border-[#176B87] bg-[#176B87] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                      aria-hidden="true"
                    >
                      {input.complexity === opt.value && <CheckCircle2 className="h-3 w-3" />}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Hosting &amp; Infrastructure Posture
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TCO_HOSTING_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      setInput((prev) => ({
                        ...prev,
                        hostingMode: opt.value as TcoHostingMode,
                      }))
                    }
                    className={`rounded-lg border p-3.5 text-left transition ${
                      input.hostingMode === opt.value
                        ? 'border-[#101B2D] bg-[#101B2D] text-white'
                        : 'border-slate-200 bg-[#F4F7FA] text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`text-xs font-bold ${
                        input.hostingMode === opt.value ? 'text-white' : 'text-[#101B2D]'
                      }`}
                    >
                      {opt.label}
                    </div>
                    <div
                      className={`text-[11px] mt-1 leading-snug ${
                        input.hostingMode === opt.value ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {opt.hint}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column TCO Comparison Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {result.options.map((opt) => {
          const isRecommended = opt.id === result.recommendedId;
          const isLowest = opt.id === result.lowestCostId;

          return (
            <div
              key={opt.id}
              className={`flex flex-col justify-between rounded-xl border bg-white p-6 transition ${
                isRecommended
                  ? 'border-[#176B87] ring-1 ring-[#176B87]/25 shadow-sm'
                  : 'border-slate-200 shadow-xs'
              }`}
            >
              <div className="space-y-5">
                {/* Header & Posture Labels */}
                <div className="space-y-2 border-b border-slate-200 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 min-h-[22px]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                      {opt.seatTaxFree ? '$0 Per-Seat License' : 'Per-Seat Licensed'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isRecommended && (
                        <span className="rounded bg-[#176B87] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                          Suggested Fit
                        </span>
                      )}
                      {isLowest && !isRecommended && (
                        <span className="rounded border border-slate-300 bg-[#F4F7FA] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#101B2D]">
                          Lowest 3-Yr Cost
                        </span>
                      )}
                    </div>
                  </div>

                  <h4 className="font-display text-xl font-bold text-[#101B2D]">{opt.label}</h4>
                  <p className="text-xs text-slate-500">{opt.subtitle}</p>
                </div>

                {/* 3-Year Total Readout */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Indicative 3-Year Total
                  </div>
                  <div className="mt-1 font-display text-3xl font-extrabold text-[#101B2D] tabular-nums">
                    {formatUsd(opt.threeYearTotalUsd)}
                  </div>
                </div>

                {/* Cost Composition Bar */}
                <div className="space-y-2">
                  <div className="flex h-2.5 w-full overflow-hidden rounded bg-slate-100">
                    {opt.licenseSharePct > 0 && (
                      <div
                        style={{ width: `${opt.licenseSharePct}%` }}
                        className="bg-[#101B2D]"
                        title={`Software Licensing: ${opt.licenseSharePct}%`}
                      />
                    )}
                    {opt.engineeringSharePct > 0 && (
                      <div
                        style={{ width: `${opt.engineeringSharePct}%` }}
                        className="bg-[#176B87]"
                        title={`Engineering & Maintenance: ${opt.engineeringSharePct}%`}
                      />
                    )}
                    {opt.hostingSharePct > 0 && (
                      <div
                        style={{ width: `${opt.hostingSharePct}%` }}
                        className="bg-[#38B6A5]"
                        title={`Hosting & Ops: ${opt.hostingSharePct}%`}
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-600 tabular-nums">
                    <div>
                      <span className="inline-block h-2 w-2 rounded-xs bg-[#101B2D] mr-1" />
                      Lic: <strong className="text-[#101B2D]">{formatUsd(opt.threeYearLicenseUsd)}</strong>
                    </div>
                    <div>
                      <span className="inline-block h-2 w-2 rounded-xs bg-[#176B87] mr-1" />
                      Eng: <strong className="text-[#101B2D]">{formatUsd(opt.threeYearEngineeringUsd)}</strong>
                    </div>
                    <div>
                      <span className="inline-block h-2 w-2 rounded-xs bg-[#38B6A5] mr-1" />
                      Host: <strong className="text-[#101B2D]">{formatUsd(opt.threeYearHostingUsd)}</strong>
                    </div>
                  </div>
                </div>

                {/* Year-by-Year Breakdown Table */}
                <div className="rounded-lg border border-slate-200 bg-[#F4F7FA] p-3">
                  <table className="w-full text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-slate-200 text-left font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        <th className="pb-1.5">Year</th>
                        <th className="pb-1.5">Users</th>
                        <th className="pb-1.5 text-right">Annual Est.</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80">
                      {opt.yearly.map((y) => (
                        <tr key={y.year}>
                          <td className="py-1.5 font-semibold text-[#101B2D]">Year {y.year}</td>
                          <td className="py-1.5 text-slate-600">{y.users}</td>
                          <td className="py-1.5 text-right font-mono font-semibold text-[#101B2D]">
                            {formatUsd(y.totalUsd)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Strength & Trade-Off */}
                <div className="space-y-2 text-xs leading-relaxed">
                  <p className="text-slate-700">
                    <strong className="text-[#101B2D]">Strength:</strong> {opt.keyStrength}
                  </p>
                  <p className="text-slate-600">
                    <strong className="text-[#101B2D]">Trade-off:</strong> {opt.keyTradeoff}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Architectural Takeaway & Enquiry Handoff */}
      <div className="rounded-xl border border-[#243551] bg-[#101B2D] p-6 sm:p-8 text-white">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#38B6A5]">
              Architectural Takeaway · Suggested Track: {result.recommendedLabel}
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{result.breakEvenNote}</p>
            <div className="flex items-start gap-2 pt-1 text-[11px] text-slate-400">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
              <span>
                Planning benchmark only: figures illustrate directional 3-year ownership dynamics
                using your selected assumptions. Actual costs vary by Odoo regional pricing,
                data-migration volume, and integration scope.
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleOpenEnquiry}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#176B87] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5]"
            >
              <span>Discuss This Model</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <Link
              href="/scope-estimator"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-[#38B6A5] hover:text-white"
            >
              <Compass className="h-4 w-4 text-[#38B6A5]" aria-hidden="true" />
              <span>Open Full 5-Step Scope Estimator</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
