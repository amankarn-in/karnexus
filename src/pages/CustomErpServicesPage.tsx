import React from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { customErpServices } from '../config/site';
import {
  Boxes,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileCode,
  Server,
  Database,
  BarChart3,
  Lock,
  Workflow,
  Zap,
  Calculator,
} from 'lucide-react';

export const CustomErpServicesPage: React.FC = () => {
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
              <Boxes className="h-4 w-4" aria-hidden="true" />
              <span>Core Engineering Specialization</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              End-to-End Custom ERP Development
            </h1>

            <p className="text-base text-slate-300 leading-relaxed sm:text-lg">
              We design, build, and deploy purpose-built enterprise resource planning platforms
              tailored to your proprietary workflows, data models, and financial controls—with zero
              per-seat licensing taxes and complete source-code ownership.
            </p>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                href="/project-enquiry?service=Custom%20ERP%20Development"
                className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition"
              >
                <span>Discuss Your Custom ERP Architecture</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/odoo-editions-and-hosting#tco-calculator"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition"
              >
                <Calculator className="h-4 w-4 text-[#38B6A5]" aria-hidden="true" />
                <span>Compare 3-Year TCO vs. Odoo</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Custom ERP vs Off-the-Shelf Comparison */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#176B87]">
              Why Build Custom
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl">
              Custom ERP vs. Commercial Off-the-Shelf (COTS)
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Standard ERP packages are engineered for average workflows. When your competitive
              advantage depends on proprietary operations, custom architecture eliminates recurring
              seat taxes and process friction.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* COTS Limitations */}
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                  Off-The-Shelf SaaS ERPs
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                  Vendor Lock-In
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#101B2D]">
                Rigid Workflows &amp; Recurring Seat Taxes
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#101B2D]">Exponential Seat Costs:</strong> Recurring
                    monthly per-user fees escalate rapidly as operational and field teams expand.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#101B2D]">Operational Friction:</strong> Forces teams
                    to bend real-world business processes around rigid software assumptions.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#101B2D]">Bloated Interfaces:</strong> Unused menus,
                    screens, and fields slow down daily high-volume transaction entry.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#101B2D]">Data Captivity:</strong> Proprietary schemas,
                    export friction, and vendor upgrade schedules that break external plugins.
                  </span>
                </li>
              </ul>
            </div>

            {/* Custom ERP Advantages */}
            <div className="rounded-xl border border-[#176B87]/30 bg-[#176B87]/[0.04] p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-[#176B87]/20 pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#176B87]">
                  Karnexus Custom ERP
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#101B2D]">
                  100% IP Ownership
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#101B2D]">
                Tailored Systems Built for Your Operations
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#101B2D]">Zero Per-User Licensing:</strong> Scale from
                    25 to 5,000+ users without software seat-tax spikes—only standard cloud hosting.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#101B2D]">Exact Workflow Alignment:</strong> Custom
                    approval ladders, dynamic pricing engines, and field consoles built around your
                    operations.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#101B2D]">High-Throughput Ergonomics:</strong>{' '}
                    Responsive React &amp; TypeScript views engineered for rapid daily operator use.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#101B2D]">Total Code Sovereignty:</strong> Full Git
                    repository ownership, clean PostgreSQL schemas, and multi-cloud portability.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Detailed Services Breakdown */}
      <section
        id="services-breakdown"
        className="py-16 bg-[#F4F7FA] border-b border-slate-200 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#176B87]">
              End-to-End Delivery
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl">
              Complete Lifecycle Custom ERP Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From business process modeling to production cutover, we take end-to-end engineering
              ownership of your custom ERP platform.
            </p>
          </div>

          <div className="space-y-10">
            {customErpServices.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-32 rounded-xl border border-slate-200 bg-white p-7 shadow-xs lg:p-10"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 border-b border-slate-200 pb-7">
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#101B2D] text-[#38B6A5] font-mono font-bold text-xs tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#176B87]">
                        Custom ERP Engineering
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#101B2D] sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Link
                      href={`/project-enquiry?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#176B87]/30 bg-[#176B87]/[0.06] px-4 py-2.5 text-xs font-semibold text-[#101B2D] hover:bg-[#176B87] hover:text-white transition"
                    >
                      <span>Request Scope &amp; Estimate</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Business Problem Solved */}
                <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="h-5 w-5 text-amber-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-[#101B2D]">
                        The Core Bottleneck This Eliminates
                      </h4>
                      <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                        {service.businessProblem}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Engagement Scope & Deliverables Grid */}
                <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Scope */}
                  <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 space-y-4">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#101B2D] flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87]" aria-hidden="true" />
                      <span>Engineering Scope &amp; Activities</span>
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {service.scopeOfEngagement.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deliverables & Tech Stack */}
                  <div className="flex flex-col justify-between space-y-6 rounded-xl border border-slate-200 bg-[#F4F7FA] p-6">
                    <div className="space-y-4">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#101B2D] flex items-center gap-2">
                        <FileCode className="h-4 w-4 text-[#176B87]" aria-hidden="true" />
                        <span>Tangible Technical Deliverables</span>
                      </h4>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {service.techStack && (
                      <div className="pt-4 border-t border-slate-200">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                          Core Technologies &amp; Tooling
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {service.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#101B2D]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Common Modules Built in Custom ERPs */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#176B87]">
              Modular Architecture
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D]">
              Modules We Commonly Build &amp; Integrate
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Every custom ERP is assembled from independently testable domain modules configured to
              your exact business taxonomy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Workflow,
                title: 'Custom Approval & Routing Engines',
                desc: 'Multi-tier authorization workflows based on monetary limits, cost centers, branch geography, and vendor classifications with email and mobile approvals.',
              },
              {
                icon: Database,
                title: 'Multi-Warehouse Inventory & Lot Tracking',
                desc: 'Real-time stock valuation (FIFO, Weighted Average), serial number tracking, barcode scanning, bin locations, and automated purchase reorder triggers.',
              },
              {
                icon: BarChart3,
                title: 'Custom Billing & Revenue Recognition',
                desc: 'Milestone-based invoicing, complex usage billing, recurring subscription engines, automated PDF tax invoicing, and bank reconciliation hooks.',
              },
              {
                icon: Lock,
                title: 'Customer & Supplier Self-Service Portals',
                desc: 'Branded external portals allowing clients and vendors to place orders, upload compliance documents, track delivery manifests, and download statements.',
              },
              {
                icon: Zap,
                title: 'Dispatch, Field Service & Fleet Tracking',
                desc: 'Mobile-optimized dispatch consoles, GPS delivery tracking, automated proof-of-delivery signatures, and real-time field status telemetry.',
              },
              {
                icon: Server,
                title: 'Third-Party SaaS & Hardware Connectors',
                desc: 'High-volume webhooks and API integrations connecting your custom ERP with Shopify, Stripe, courier networks, IoT scales, and manufacturing PLCs.',
              },
            ].map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#101B2D] text-[#38B6A5]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#101B2D]">{mod.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Midnight Navy Call to Action */}
      <section className="py-16 bg-[#101B2D] text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
            Own Your Core Business Infrastructure
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Ready to build an ERP that matches how you operate?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Stop forcing your operations into someone else&apos;s software template. Work directly
            with our systems engineering team to architect an enterprise platform built for
            long-term ownership.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/project-enquiry?service=Custom%20ERP%20Development"
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition"
            >
              <span>Schedule an ERP Architecture Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/scope-estimator"
              className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition"
            >
              <span>Estimate Project Scope</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
