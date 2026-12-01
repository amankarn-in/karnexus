import React, { useState } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ErpTcoCalculator } from '../components/ErpTcoCalculator';
import {
  odooEditionsComparison,
  odooHostingOptions,
} from '../config/site';
import {
  Server,
  Layers,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  HelpCircle,
  Calculator,
  Compass,
} from 'lucide-react';

export const OdooEditionsAndHostingPage: React.FC = () => {
  const [selectedHostingTab, setSelectedHostingTab] = useState<string>('docker-cloud-vps');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = [
    'all',
    'Licensing',
    'Architecture',
    'Development',
    'Core Modules',
    'Financials',
    'Operations',
    'Support',
  ];

  const filteredFeatures =
    filterCategory === 'all'
      ? odooEditionsComparison
      : odooEditionsComparison.filter((f) => f.category === filterCategory);

  const activeHosting =
    odooHostingOptions.find((h) => h.id === selectedHostingTab) ||
    odooHostingOptions[2];

  return (
    <div className="flex flex-col">
      {/* 1. Midnight Navy Architectural Hero */}
      <section className="relative overflow-hidden bg-[#101B2D] text-white border-b border-[#243551] py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              <Server className="h-4 w-4" aria-hidden="true" />
              <span>Architectural Decision Guide</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              Odoo Editions, Hosting Architecture &amp; 3-Year TCO Guide
            </h1>

            <p className="text-base text-slate-300 leading-relaxed sm:text-lg">
              An independent, vendor-agnostic comparison of{' '}
              <strong className="font-semibold text-white">Odoo Community</strong>,{' '}
              <strong className="font-semibold text-white">Odoo Enterprise</strong>, and{' '}
              <strong className="font-semibold text-white">Custom Modular ERP</strong>—paired with
              a 3-year ownership calculator and the four primary hosting models.
            </p>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <a
                href="#tco-calculator"
                className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F]"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Launch 3-Year TCO Calculator</span>
              </a>
              <Link
                href="/project-enquiry?category=Odoo%20Development"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#38B6A5] hover:text-white"
              >
                <span>Get an Edition &amp; Hosting Recommendation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/odoo-faqs"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                <HelpCircle className="h-4 w-4 text-[#38B6A5]" aria-hidden="true" />
                <span>Odoo FAQs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Jump Bar */}
      <nav
        aria-label="Guide sections"
        className="sticky top-[65px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md py-3 shadow-2xs"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 shrink-0 mr-2">
              Sections:
            </span>
            {[
              { href: '#editions-matrix', label: '01 · Editions Matrix' },
              { href: '#tco-calculator', label: '02 · 3-Year TCO Calculator' },
              { href: '#hosting-models', label: '03 · 4 Hosting Models' },
              { href: '#decision-matrix', label: '04 · Decision Rubric' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-lg border border-slate-200 bg-[#F4F7FA] px-3 py-1.5 text-xs font-semibold text-[#101B2D] transition hover:border-[#176B87] hover:bg-[#176B87]/[0.06] hover:text-[#176B87]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* 2. Part 1: Executive Summary & Feature Matrix (Community vs Enterprise) */}
      <section id="editions-matrix" className="scroll-mt-28 py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#176B87]">
              Part 01 · The Editions
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl">
              Odoo Community vs. Odoo Enterprise
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Both editions share the exact same PostgreSQL database architecture and Python ORM
              core. The practical difference lies in proprietary modules, per-user license
              contracts, and hosting versatility.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Odoo Community Summary Card */}
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#101B2D] text-[#38B6A5]">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#176B87]">
                    LGPLv3 · Zero License Fee
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#101B2D]">Odoo Community</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    The core open-source engine released under the LGPLv3 license. Zero software
                    licensing fees, full source code sovereignty, and no per-user monthly bills.
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                    Key Strengths
                  </span>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>Zero recurring license fees regardless of company headcount</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>Unlimited custom Python module development on your own VPS</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>Complete database access with zero vendor lock-in</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>Supported by the Odoo Community Association (OCA) ecosystem</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-950 leading-relaxed">
                  <strong className="block font-semibold mb-1">Trade-offs to consider:</strong>
                  Lacks native dynamic accounting reports (requires OCA or custom addons), no Studio
                  drag-and-drop builder, and no official mobile native apps (uses responsive web /
                  PWA instead).
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200">
                <Link
                  href="/project-enquiry?service=Odoo%20Implementation"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                >
                  <span>Consult on Odoo Community Deployment</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Odoo Enterprise Summary Card */}
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#176B87] text-white">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                    Commercial Per-User License
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#101B2D]">
                    Odoo Enterprise
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    The commercial edition layered on top of Community. Adds proprietary financial
                    modules, automated bank feeds, barcode workflows, and native iOS/Android apps.
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                    Key Strengths
                  </span>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>Full automated accounting reports, dynamic P&amp;L, and bank sync</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>Odoo Studio for visual field additions and view adjustments</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>Official native mobile apps for iOS and Android</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>Standard core database upgrade scripts provided by Odoo S.A.</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-300 bg-white p-4 text-xs text-slate-700 leading-relaxed">
                  <strong className="block font-semibold text-[#101B2D] mb-1">
                    Trade-offs to consider:
                  </strong>
                  Requires recurring annual per-user license fees that scale linearly with headcount.
                  Custom modules still require developer migration between major Odoo releases.
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200">
                <Link
                  href="/project-enquiry?service=Odoo%20Implementation"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                >
                  <span>Consult on Odoo Enterprise Implementation</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Side-by-Side Detailed Feature Matrix */}
          <div className="mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-xl font-bold text-[#101B2D]">
                  Feature-by-Feature Comparison Matrix
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Filter by functional category to analyze specific operational requirements.
                </p>
              </div>

              {/* Category Filter Controls */}
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilterCategory(cat)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold capitalize transition ${
                      filterCategory === cat
                        ? 'border-[#101B2D] bg-[#101B2D] text-white'
                        : 'border-slate-200 bg-[#F4F7FA] text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#101B2D] text-white uppercase font-mono tracking-wider border-b border-[#243551]">
                  <tr>
                    <th className="p-4 w-1/4">Functional Capability</th>
                    <th className="p-4 w-1/3">Odoo Community</th>
                    <th className="p-4 w-1/3 bg-[#16243B]">Odoo Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredFeatures.map((item) => (
                    <tr key={item.feature} className="hover:bg-[#F4F7FA]/70 transition">
                      <td className="p-4 font-semibold text-[#101B2D] align-top">
                        <div>{item.feature}</div>
                        <span className="text-[10px] text-slate-400 uppercase font-mono mt-0.5 block">
                          {item.category}
                        </span>
                      </td>
                      <td className="p-4 text-slate-700 align-top bg-[#F4F7FA]/40">
                        <div className="font-medium">{item.community}</div>
                      </td>
                      <td className="p-4 text-[#101B2D] align-top bg-[#176B87]/[0.03] font-medium">
                        <div>{item.enterprise}</div>
                        {item.notes && (
                          <div className="text-[11px] text-slate-500 mt-1">{item.notes}</div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Part 2: Interactive 3-Year TCO & Hosting Calculator */}
      <section
        id="tco-calculator"
        className="scroll-mt-28 py-16 lg:py-20 bg-[#F4F7FA] border-b border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#176B87]">
              Part 02 · Financial Ownership Comparison
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl">
              3-Year Odoo vs. Custom ERP TCO Calculator
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Adjust your active operational headcount, 3-year team growth, customization depth, and
              hosting model to evaluate how per-seat Enterprise licensing compares against
              self-hosted Odoo Community and a 100%-owned Custom Modular ERP.
            </p>
          </div>

          <ErpTcoCalculator />
        </div>
      </section>

      {/* 4. Part 3: The 4 Odoo Hosting Deployment Models */}
      <section id="hosting-models" className="scroll-mt-28 py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#176B87]">
              Part 03 · Hosting &amp; Infrastructure
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl">
              The 4 Odoo Hosting Deployment Models
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Your hosting posture directly dictates whether you can deploy custom Python modules,
              inspect server logs, run background integration workers, and control recurring
              infrastructure costs.
            </p>
          </div>

          {/* Interactive Hosting Tabs */}
          <div
            role="tablist"
            aria-label="Odoo hosting deployment models"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-8"
          >
            {odooHostingOptions.map((opt) => {
              const active = selectedHostingTab === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedHostingTab(opt.id)}
                  className={`flex flex-col items-start justify-center rounded-xl border p-4 text-left transition ${
                    active
                      ? 'border-[#101B2D] bg-[#101B2D] text-white shadow-xs'
                      : 'border-slate-200 bg-[#F4F7FA] text-slate-700 hover:border-[#176B87] hover:bg-white'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                      active ? 'text-[#38B6A5]' : 'text-slate-500'
                    }`}
                  >
                    {opt.type}
                  </span>
                  <span
                    className={`font-display text-sm font-bold mt-1 ${
                      active ? 'text-white' : 'text-[#101B2D]'
                    }`}
                  >
                    {opt.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Hosting Details Showcase */}
          <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                  {activeHosting.type} Deployment
                </div>
                <h3 className="font-display text-2xl font-bold text-[#101B2D] mt-1.5">
                  {activeHosting.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{activeHosting.subtitle}</p>
              </div>

              <div className="flex flex-wrap gap-2.5 text-xs">
                <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-medium text-slate-700">
                  <span className="text-slate-500">Custom Modules: </span>
                  <strong
                    className={
                      activeHosting.customModuleSupport ? 'text-[#176B87]' : 'text-amber-700'
                    }
                  >
                    {activeHosting.customModuleSupport ? 'Supported' : 'Restricted'}
                  </strong>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-medium text-slate-700">
                  <span className="text-slate-500">SSH / Root: </span>
                  <strong className={activeHosting.sshAccess ? 'text-[#176B87]' : 'text-amber-700'}>
                    {activeHosting.sshAccess ? 'Full Access' : 'Not Available'}
                  </strong>
                </div>
              </div>
            </div>

            {/* Pros and Cons Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3.5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#176B87] flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Key Advantages</span>
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {activeHosting.pros.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3.5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-amber-800 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  <span>Limitations &amp; Caveats</span>
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {activeHosting.cons.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <AlertTriangle
                        className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Ideal for & Karnexus role */}
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 pt-6 border-t border-slate-200 text-sm">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <strong className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 block mb-1.5">
                  Ideal Use Case
                </strong>
                <p className="text-slate-700 leading-relaxed">{activeHosting.idealFor}</p>
              </div>

              <div className="rounded-xl border border-[#176B87]/25 bg-[#176B87]/[0.05] p-5">
                <strong className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#176B87] block mb-1.5">
                  How Karnexus Delivers This
                </strong>
                <p className="text-[#101B2D] leading-relaxed">{activeHosting.karnexusRole}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Practical Decision Matrix */}
      <section
        id="decision-matrix"
        className="scroll-mt-28 py-16 bg-[#F4F7FA] border-b border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#176B87]">
              Part 04 · Selection Rubric
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D]">
              Which Combination Fits Your Organization?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Match your team size, customization depth, and compliance posture to a proven
              deployment pattern.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                index: 'SCENARIO 01',
                title: 'Growing Business / License-Conscious',
                body: 'You need core ERP capabilities without committing to escalating annual per-user software licensing as operations grow.',
                recommendation: 'Odoo Community on a Dockerized Cloud VPS (AWS / Hetzner).',
              },
              {
                index: 'SCENARIO 02',
                title: 'Standard Flows / Zero Code',
                body: 'You want out-of-the-box Enterprise accounting and have no requirement for custom Python addons or external worker queues.',
                recommendation: 'Odoo Enterprise on Odoo Online (SaaS) or Odoo.sh.',
              },
              {
                index: 'SCENARIO 03',
                title: 'High Customization / APIs / Scale',
                body: 'You run unique approval ladders, CRM & payment connectors, high order velocity, and require dedicated PostgreSQL tuning.',
                recommendation:
                  'Dedicated Docker VPS Odoo (Community/Enterprise) or a Custom Modular ERP.',
              },
            ].map((item) => (
              <div
                key={item.index}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#176B87]">
                    {item.index}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#101B2D]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F4F7FA] p-3.5 text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#101B2D]">Recommended:</strong> {item.recommendation}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Midnight Navy CTA Band */}
      <section className="py-16 bg-[#101B2D] text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
            Vendor-Agnostic Architecture Review
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-white">
            Unsure which edition or server posture fits your roadmap?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            We review your operational workflows, user growth, and third-party integrations to
            deliver an honest infrastructure and licensing recommendation.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/project-enquiry?category=Odoo%20Development"
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition"
            >
              <span>Discuss Your Infrastructure</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/scope-estimator"
              className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition"
            >
              <Compass className="h-4 w-4 text-[#38B6A5]" aria-hidden="true" />
              <span>Try Scope Estimator</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
