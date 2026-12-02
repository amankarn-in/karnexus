import React from 'react';
import { Link } from '../context/RouterContext';
import { trackEvent } from '../utils/analytics';
import { siteConfig, deliveryProcess, whyWorkWithUs } from '../config/site';
import {
  PRIMARY_SERVICES,
  CUSTOMER_SEGMENTS,
  TECHNOLOGY_EXPERTISE,
} from '../config/services';
import { PRODUCT_CATEGORIES, KARNEXUS_PRODUCTS } from '../config/products';
import { PRODUCTS_ENABLED } from '../config/featureFlags';
import { KARNEXUS_INDUSTRIES } from '../config/industries';
import { SOLUTION_BLUEPRINTS, KARNEXUS_INSIGHTS } from '../config/workAndInsights';
import { EnterpriseArchitectureVisual } from '../components/EnterpriseArchitectureVisual';
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Layers,
  BookOpen,
  Compass,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const featuredConnectors = KARNEXUS_PRODUCTS.filter((product) => product.hasDetailPage);
  const featuredBlueprints = SOLUTION_BLUEPRINTS.slice(0, 4);
  const featuredInsights = KARNEXUS_INSIGHTS.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* 1. HERO — Engineering Business Systems. Building Connected Enterprises. */}
      <section className="relative overflow-hidden bg-[#101B2D] text-white border-b border-[#243551]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#176B87]/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#38B6A5]">
                {PRODUCTS_ENABLED
                  ? 'Global Software Engineering & Technology Products'
                  : 'Global Software Engineering & Enterprise ERP'}
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-balance">
                {siteConfig.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                {siteConfig.hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/project-enquiry"
                  onClick={() =>
                    trackEvent('service_cta_click', {
                      source_page: '/',
                      cta_label: 'Hero Discuss a Project',
                      destination: '/project-enquiry',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101B2D] whitespace-nowrap"
                >
                  <span>Discuss a Project</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>

                <Link
                  href={PRODUCTS_ENABLED ? '/products' : '/services'}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600/80 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-[#1C2D49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5] whitespace-nowrap"
                >
                  <span>{PRODUCTS_ENABLED ? siteConfig.hero.secondaryCta : 'Explore Services'}</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-[#243551]">
                <p className="font-mono text-[11px] tracking-wide text-slate-400">
                  India · Middle East · Europe · North America
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EnterpriseArchitectureVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES — Seven Core Engineering Capabilities */}
      <section className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Engineering Services
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
                What Karnexus Designs, Builds &amp; Delivers
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Seven focused engineering practices covering enterprise ERP, custom applications,
                Python APIs, system integration, cloud infrastructure, automation, and Odoo.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 self-start lg:self-auto text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>View All Seven Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRIMARY_SERVICES.map((service, index) => (
              <Link
                key={service.slug}
                href={service.path}
                className={`group rounded-xl border border-slate-200 bg-[#F4F7FA]/55 p-6 flex flex-col justify-between transition hover:border-[#176B87]/50 hover:bg-white hover:shadow-xs ${
                  index === 0 ? 'lg:col-span-2 bg-white' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-semibold text-[#176B87]">{service.number}.</span>
                    <span className="text-slate-400">{service.enquiryCategory}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#101B2D] group-hover:text-[#176B87] transition">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-[#176B87] group-hover:text-[#101B2D] transition">
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BUSINESS CHALLENGES & CUSTOMER SEGMENTS */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Business Challenges We Solve
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
              Technology Built Around How Your Organization Operates
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Whether modernizing an enterprise ERP, launching a SaaS backend, or connecting Odoo
              to external platforms, each engagement is scoped around concrete operational needs.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CUSTOMER_SEGMENTS.map((segment) => (
              <div
                key={segment.code}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="font-mono text-[11px] font-semibold text-[#176B87]">
                    {segment.name}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#101B2D] leading-snug">
                    {segment.message}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {segment.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-[#176B87] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={segment.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                  >
                    <span>{segment.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES — Five Operational Sectors */}
      <section className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Industry Solutions
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
                Systems Designed for Operational Businesses
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Software architecture tailored to industries where inventory accuracy, fulfillment
                velocity, and financial traceability directly impact margin.
              </p>
            </div>

            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 self-start lg:self-auto text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>Explore All Industry Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {KARNEXUS_INDUSTRIES.map((industry) => (
              <Link
                key={industry.id}
                href={industry.path}
                className="group rounded-xl border border-slate-200 bg-[#F4F7FA]/55 p-5 flex flex-col justify-between transition hover:border-[#176B87]/50 hover:bg-white"
              >
                <div className="space-y-2.5">
                  <div className="font-mono text-xs font-semibold text-[#176B87]">
                    {industry.number}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#101B2D] group-hover:text-[#176B87] transition">
                    {industry.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{industry.summary}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-200/80 font-mono text-[10px] text-slate-500">
                  {industry.relevantSystems[0]}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED WORK — Architectural Solution Blueprints */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Featured Work · Solution Blueprints
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
                Reference Architectures &amp; Solution Blueprints
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Conceptual architecture blueprints illustrating how Karnexus engineers maintainable
                ERP cores, resilient integrations, and operational automation.
              </p>
            </div>

            <Link
              href="/work/solution-blueprints"
              className="inline-flex items-center gap-1.5 self-start lg:self-auto text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>Browse All Blueprints</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredBlueprints.map((bp) => (
              <div
                key={bp.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-semibold text-[#176B87]">
                      {bp.code} · {bp.domainLabel}
                    </span>
                    <span className="text-slate-400">{bp.classification}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#101B2D]">{bp.title}</h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{bp.architecturalApproach}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-slate-500">
                    {bp.technologies.slice(0, 3).join(' · ')}
                  </span>
                  <Link
                    href="/work/solution-blueprints"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY EXPERTISE */}
      <section className="bg-white border-b border-slate-200 py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              <Layers className="h-4 w-4" />
              <span>Technology Expertise</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
              Modern, Maintainable Engineering Stack
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We focus on battle-tested backend, ERP, web, and cloud technologies used daily by our
              engineering team.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNOLOGY_EXPERTISE.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 space-y-3"
              >
                <h3 className="font-display text-base font-bold text-[#101B2D]">
                  {group.category}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{group.summary}</p>
                <div className="pt-3 border-t border-slate-200 font-mono text-[11px] text-[#101B2D] leading-relaxed">
                  {group.items.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRODUCTS — Midnight Navy Technical Showcase */}
      {PRODUCTS_ENABLED && (
        <section className="bg-[#101B2D] text-white border-b border-[#243551] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#38B6A5]">
                Karnexus Products · Pillar 02
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Commercial Integration Products &amp; Odoo Connectors
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Alongside software engineering services, Karnexus is building commercial Odoo
                connectors to standardize CRM, payment, logistics, and communication integrations.
              </p>
            </div>

            <Link
              href="/products/odoo-connectors"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-lg bg-[#176B87] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] whitespace-nowrap"
            >
              <span>Explore Odoo Connectors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 4 Product Category Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((category, idx) => (
              <div
                key={category.id}
                className="rounded-xl border border-[#243551] bg-[#16243B]/80 p-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#38B6A5]">
                    0{idx + 1} · {category.shortTitle}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <div className="pt-5 mt-5 border-t border-[#243551]">
                  <Link
                    href={`/products?category=${category.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38B6A5] hover:text-white transition"
                  >
                    <span>{category.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Initial CRM Connector Lineup */}
          <div className="mt-12 pt-10 border-t border-[#243551]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Initial Odoo CRM Connector Priority
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Transparent roadmap status — request product details, early access, or custom
                  deployment.
                </p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Targeting Odoo 17.0 &amp; 18.0
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {featuredConnectors.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="group rounded-xl border border-[#243551] bg-[#16243B] p-6 transition hover:border-[#38B6A5]/60 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-[#38B6A5] uppercase tracking-wider">
                        {product.status}
                      </span>
                      <span className="text-slate-400">{product.priorityNote}</span>
                    </div>

                    <h4 className="font-display text-lg font-bold text-white group-hover:text-[#38B6A5] transition">
                      {product.name}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#243551] flex items-center justify-between text-xs font-semibold text-white">
                    <span className="font-mono text-slate-400">{product.technicalName}</span>
                    <span className="inline-flex items-center gap-1 text-[#38B6A5] group-hover:text-white transition">
                      <span>Request Product Info</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        </section>
      )}

      {/* 8. WHY KARNEXUS — Engineering Principles & Delivery Approach */}
      <section className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Why Karnexus
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
              Engineered for Reliability, Clarity, and Long-Term Ownership
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyWorkWithUs.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 space-y-3"
              >
                <div className="font-mono text-xs font-semibold text-[#176B87]">0{idx + 1}</div>
                <h3 className="font-display text-lg font-bold text-[#101B2D]">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}

            <div className="rounded-xl border border-[#176B87]/30 bg-[#101B2D] text-white p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <ShieldCheck className="h-6 w-6 text-[#38B6A5]" />
                <h3 className="font-display text-lg font-bold text-white">
                  Transparent Engineering Governance
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  No exaggerated claims, no hidden lock-in. Every engagement starts with realistic
                  scoping, documented architecture, and explicit code ownership.
                </p>
              </div>
              <Link
                href="/about/engineering-principles"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38B6A5] hover:text-white transition"
              >
                <span>Read Our Engineering Principles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. PROCESS — Six-Stage Discovery to Deployment */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                <Compass className="h-4 w-4" />
                <span>Delivery Process</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
                From Business Requirements to Production-Ready Software
              </h2>
            </div>

            <Link
              href="/about/our-approach"
              className="inline-flex items-center gap-1.5 self-start lg:self-auto text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>Our Delivery Approach</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {deliveryProcess.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#176B87]">{step.number}</span>
                  <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#101B2D]">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                <ul className="space-y-1.5 pt-1 text-xs text-slate-600">
                  {step.activities.slice(0, 2).map((act) => (
                    <li key={act} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#176B87] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INSIGHTS — Technical & Business Resources */}
      <section className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                <BookOpen className="h-4 w-4" />
                <span>Insights &amp; Technical Guides</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
                Architectural Guides for Technology &amp; Operations Leaders
              </h2>
            </div>

            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 self-start lg:self-auto text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>Explore All Insights</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredInsights.map((insight) => (
              <Link
                key={insight.slug}
                href={`/insights/${insight.slug}`}
                className="group rounded-xl border border-slate-200 bg-[#F4F7FA]/55 p-6 flex flex-col justify-between space-y-5 transition hover:border-[#176B87]/50 hover:bg-white"
              >
                <div className="space-y-3">
                  <div className="font-mono text-[11px] text-slate-500">
                    <span className="font-semibold text-[#176B87]">{insight.categoryLabel}</span>
                    <span className="px-1.5" aria-hidden="true">·</span>
                    <span>{insight.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#101B2D] group-hover:text-[#176B87] transition leading-snug">
                    {insight.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {insight.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] group-hover:text-[#101B2D] transition">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA — Discuss a Project */}
      <section className="bg-[#101B2D] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
            Start a Conversation
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] leading-tight text-balance">
            Let&rsquo;s engineer a better way to run your business.
          </h2>

          <p className="mx-auto max-w-2xl text-base text-slate-300 leading-relaxed">
            Whether you are planning an ERP initiative, building custom business software, or
            integrating critical operational platforms, our engineering team is ready to discuss
            your goals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/project-enquiry"
              onClick={() =>
                trackEvent('service_cta_click', {
                  source_page: '/',
                  cta_label: 'Final Discuss a Project',
                  destination: '/project-enquiry',
                })
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] whitespace-nowrap"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/scope-estimator"
              onClick={() =>
                trackEvent('service_cta_click', {
                  source_page: '/',
                  cta_label: 'Final Scope Estimator',
                  destination: '/scope-estimator',
                })
              }
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-[#1C2D49] whitespace-nowrap"
            >
              <span>Estimate Project Scope</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
