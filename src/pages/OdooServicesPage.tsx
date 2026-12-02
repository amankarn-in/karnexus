import React from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { odooServices } from '../config/site';
import { PRODUCTS_ENABLED } from '../config/featureFlags';
import {
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileCode,
  Server,
} from 'lucide-react';

export const OdooServicesPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Midnight Navy Architectural Hero */}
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
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Independent Odoo Engineering Practice</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              Odoo Consulting, Customization &amp; Development Services
            </h1>

            <p className="text-base text-slate-300 leading-relaxed sm:text-lg">
              Tailored ERP implementations, safe database migrations, clean upgrade-safe module
              development, and resilient external integrations engineered strictly around your
              operational workflows.
            </p>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                href="/project-enquiry?category=Odoo%20Development"
                className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition"
              >
                <span>Discuss Your Odoo Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/odoo-editions-and-hosting"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition"
              >
                <Server className="h-4 w-4 text-[#38B6A5]" aria-hidden="true" />
                <span>Editions, Hosting &amp; TCO Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Jump Navigation */}
      <nav
        aria-label="Odoo service sections"
        className="sticky top-[65px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md py-3 shadow-2xs"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 shrink-0 mr-2">
              Jump to:
            </span>
            {odooServices.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="shrink-0 rounded-lg border border-slate-200 bg-[#F4F7FA] px-3 py-1.5 text-xs font-semibold text-[#101B2D] hover:border-[#176B87] hover:bg-[#176B87]/[0.06] hover:text-[#176B87] transition"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Detailed Services Breakdown */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {odooServices.map((service, index) => (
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
                      Odoo ERP Engineering
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#101B2D] sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="shrink-0">
                  <Link
                    href={`/project-enquiry?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#176B87]/30 bg-[#176B87]/[0.06] px-4 py-2.5 text-xs font-semibold text-[#101B2D] hover:bg-[#176B87] hover:text-white transition"
                  >
                    <span>Request Proposal for this Service</span>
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
                    <h3 className="text-sm font-bold text-[#101B2D]">
                      The Business Problem We Solve
                    </h3>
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
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#101B2D] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#176B87]" aria-hidden="true" />
                    <span>What the Engagement Includes</span>
                  </h3>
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
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#101B2D] flex items-center gap-2">
                      <FileCode className="h-4 w-4 text-[#176B87]" aria-hidden="true" />
                      <span>Tangible Deliverables</span>
                    </h3>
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
                        Technologies &amp; Standards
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
      </section>

      {/* Philosophy Callout Banner */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#243551] bg-[#101B2D] text-white p-8 md:p-12">
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
                Architectural Integrity
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-white">
                Why We Never Hack Odoo Core Code
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Shortcuts such as modifying core Odoo Python files or executing ad-hoc database
                mutations cause severe failures during version upgrades and official security
                patching.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                At Karnexus, we strictly use inherited ORM models, clean XML/XPath view extensions,
                OWL components, and isolated custom addon repositories—keeping your ERP standard,
                auditable, and upgrade-ready.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/project-enquiry?category=Odoo%20Development"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition"
                >
                  <span>Schedule Technical Review</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={PRODUCTS_ENABLED ? '/products/odoo-connectors' : '/scope-estimator'}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition"
                >
                  <span>
                    {PRODUCTS_ENABLED
                      ? 'Explore Karnexus Odoo Connectors'
                      : 'Estimate Project Scope'}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
