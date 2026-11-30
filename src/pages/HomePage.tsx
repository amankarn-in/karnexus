import React from 'react';
import { Link } from '../context/RouterContext';
import { siteConfig, deliveryProcess, whyWorkWithUs } from '../config/site';
import { PRODUCT_CATEGORIES, KARNEXUS_PRODUCTS } from '../config/products';
import { KARNEXUS_INDUSTRIES } from '../config/industries';
import { EnterpriseArchitectureVisual } from '../components/EnterpriseArchitectureVisual';
import {
  ArrowRight,
  Layers,
  Code2,
  GitBranch,
  Server,
  Building2,
  Briefcase,
  Package,
  Compass,
  Check,
  ShieldCheck,
} from 'lucide-react';

const CAPABILITIES = [
  {
    number: '01',
    title: 'Enterprise ERP Engineering',
    description:
      'We design and build tailored ERP systems and core business applications aligned with real operational workflows, financial controls, and long-term scalability.',
    href: '/custom-erp-development',
    cta: 'Explore ERP Engineering',
    icon: Server,
  },
  {
    number: '02',
    title: 'Odoo Development & Consulting',
    description:
      'End-to-end Odoo engineering including implementation, customization, custom module development, version migration, performance optimization, and long-term support.',
    href: '/odoo-services',
    cta: 'Explore Odoo Services',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Custom Software Development',
    description:
      'Backend platforms, APIs, business portals, workflow automation systems, and internal tools built with modern, maintainable engineering practices.',
    href: '/python-development',
    cta: 'Explore Custom Software',
    icon: Code2,
  },
  {
    number: '04',
    title: 'API & System Integration',
    description:
      'Connect ERP platforms with CRM systems, payment gateways, e-commerce platforms, logistics providers, reporting tools, and external business applications.',
    href: '/python-development',
    cta: 'Explore System Integration',
    icon: GitBranch,
  },
];

const ENGAGEMENT_MODELS = [
  {
    code: 'ENG-01',
    title: 'Enterprise Projects',
    description:
      'End-to-end design and delivery for ERP implementations, custom systems, migrations, and complex integrations.',
    icon: Building2,
  },
  {
    code: 'ENG-02',
    title: 'Engineering Partnerships',
    description:
      'Ongoing development, optimization, maintenance, and architectural support for growing businesses.',
    icon: Briefcase,
  },
  {
    code: 'ENG-03',
    title: 'Product Implementations',
    description:
      'Deployment, configuration, and customization of Karnexus integration products and connectors.',
    icon: Package,
  },
  {
    code: 'ENG-04',
    title: 'Technical Consulting',
    description:
      'Architecture reviews, system audits, integration design, and modernization roadmaps.',
    icon: Compass,
  },
];

export const HomePage: React.FC = () => {
  const featuredConnectors = KARNEXUS_PRODUCTS.filter((product) => product.hasDetailPage);

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION — Midnight Navy Architectural Canvas */}
      <section className="relative overflow-hidden bg-[#101B2D] text-white border-b border-[#243551]">
        {/* Subtle Architectural Grid Texture */}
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
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#38B6A5]">
                Enterprise Software &amp; ERP Engineering
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-balance">
                {siteConfig.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                {siteConfig.hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101B2D] whitespace-nowrap"
                >
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600/80 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-[#1C2D49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5] whitespace-nowrap"
                >
                  <span>{siteConfig.hero.secondaryCta}</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-[#243551]">
                <p className="font-mono text-[11px] tracking-wide text-slate-400">
                  ERP Engineering{' '}
                  <span className="text-slate-600 px-1.5" aria-hidden="true">·</span>
                  Custom Software{' '}
                  <span className="text-slate-600 px-1.5" aria-hidden="true">·</span>
                  System Integration{' '}
                  <span className="text-slate-600 px-1.5" aria-hidden="true">·</span>
                  Technology Products
                </p>
              </div>
            </div>

            {/* Right Column — Bespoke Interactive Architecture Diagram */}
            <div className="lg:col-span-6">
              <EnterpriseArchitectureVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION & TWO-DIVISION ARCHITECTURE */}
      <section className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                About Karnexus
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl leading-[1.15] text-balance">
                Technology should work around your business — not the other way around.
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-4 text-slate-600 text-base leading-relaxed">
              <p>
                Modern organizations depend on multiple systems to manage customers, operations,
                finance, inventory, and service delivery. When those systems operate in silos,
                businesses lose visibility, speed, and operational accuracy.
              </p>
              <p>
                Karnexus is a global software engineering company focused on solving that problem.
                We combine custom enterprise software engineering, deep ERP expertise, and
                purpose-built software products to help organizations build connected, maintainable,
                and scalable technology ecosystems.
              </p>
            </div>
          </div>

          {/* Two Commercial Pillars */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-8 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                  Division 01 · Enterprise Delivery
                </div>
                <h3 className="font-display text-2xl font-bold text-[#101B2D]">
                  Karnexus Engineering
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Enterprise ERP engineering, Odoo implementation and customization, custom Python
                  and web backend development, API architecture, and legacy system modernization.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-200/90 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
                <Link
                  href="/custom-erp-development"
                  className="inline-flex items-center gap-1.5 text-[#176B87] hover:text-[#101B2D] transition"
                >
                  <span>Enterprise ERP</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/odoo-services"
                  className="inline-flex items-center gap-1.5 text-[#176B87] hover:text-[#101B2D] transition"
                >
                  <span>Odoo Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/python-development"
                  className="inline-flex items-center gap-1.5 text-[#176B87] hover:text-[#101B2D] transition"
                >
                  <span>Custom Software</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-[#243551] bg-[#101B2D] text-white p-8 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#38B6A5]">
                  Division 02 · Commercial Software
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Karnexus Products
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Commercial integration connectors and ERP modules engineered to connect Odoo with
                  CRM platforms, payment gateways, logistics providers, and business communication
                  channels.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#243551] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-[#38B6A5] hover:text-white transition"
                >
                  <span>Explore Product Suite</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/odoo-module-support"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition"
                >
                  <span>Module Support</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES — WHAT WE DO */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              What We Do
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
              Core Engineering Capabilities
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Structured software architecture and ERP delivery designed for operational clarity,
              upgradeability, and long-term maintainability.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.number}
                  className="group rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between transition hover:border-[#176B87]/50 hover:shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#176B87]">
                        {cap.number}.
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4F7FA] text-[#101B2D] border border-slate-200">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#101B2D]">
                      {cap.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{cap.description}</p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100">
                    <Link
                      href={cap.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] group-hover:text-[#101B2D] transition"
                    >
                      <span>{cap.cta}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR PRODUCTS — Midnight Navy Technical Showcase */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#38B6A5]">
                Karnexus Products
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Software Products Built to Connect Your Business Ecosystem
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Alongside enterprise engineering, Karnexus is developing commercial integration
                products and ERP extensions designed to simplify how businesses connect critical
                platforms.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-lg bg-[#176B87] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] whitespace-nowrap"
            >
              <span>Explore All Products</span>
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
                  Initial CRM Connector Suite
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Transparent roadmap status — request early access or custom deployment timelines.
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
                      <span>View Specs</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY KARNEXUS — 5 ENTERPRISE PILLARS */}
      <section className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Why Karnexus
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
              Engineered for Reliability, Clarity, and Long-Term Scale
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {whyWorkWithUs.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 space-y-3"
              >
                <div className="font-mono text-xs font-semibold text-[#176B87]">
                  0{idx + 1}
                </div>
                <h3 className="font-display text-lg font-bold text-[#101B2D]">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}

            {/* 6th architectural trust anchor */}
            <div className="rounded-xl border border-[#176B87]/30 bg-[#101B2D] text-white p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <ShieldCheck className="h-6 w-6 text-[#38B6A5]" />
                <h3 className="font-display text-lg font-bold text-white">
                  Structured Engineering Principles
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  No exaggerated claims, no hidden lock-in. Every engagement starts with clear
                  architectural scope, documented interfaces, and explicit code ownership terms.
                </p>
              </div>
              <Link
                href="/about#principles"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38B6A5] hover:text-white transition"
              >
                <span>Read Our Engineering Principles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Industries
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
                Systems Designed for Operational Businesses
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                We build software and integrations for organizations where operational accuracy,
                process control, and connected data directly impact growth.
              </p>
            </div>

            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 self-start lg:self-auto text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
            >
              <span>Explore Industry Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KARNEXUS_INDUSTRIES.map((industry) => (
              <Link
                key={industry.id}
                href={`/industries#${industry.id}`}
                className="group rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between transition hover:border-[#176B87]/50 hover:shadow-xs"
              >
                <div className="space-y-3">
                  <div className="font-mono text-xs font-semibold text-[#176B87]">
                    {industry.number}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#101B2D] group-hover:text-[#176B87] transition">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{industry.summary}</p>
                </div>
                <div className="pt-5 mt-5 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                  {industry.relevantSystems[0]}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW WE WORK — 6-STAGE ENGINEERING LIFECYCLE */}
      <section className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              How We Work
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
              A Structured Engineering Approach
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every project follows a clear, disciplined methodology from discovery and architecture
              through controlled production deployment.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {deliveryProcess.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/50 p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#176B87]">
                    {step.number}
                  </span>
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

      {/* 8. ENGAGEMENT MODELS */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Engagement Models
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B2D] sm:text-4xl text-balance">
              Flexible Engagement Models for Growing Organizations
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <div
                  key={model.code}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {model.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#176B87]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#101B2D]">{model.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{model.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION — Midnight Navy Closing Band */}
      <section className="bg-[#101B2D] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
            Start a Conversation
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] leading-tight text-balance">
            Let&rsquo;s engineer a better way to run your business.
          </h2>

          <p className="mx-auto max-w-2xl text-base text-slate-300 leading-relaxed">
            Whether you are planning an ERP initiative, modernizing operational software, or
            looking to integrate your business platforms, our engineering team is ready to discuss
            your goals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] whitespace-nowrap"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-[#1C2D49] whitespace-nowrap"
            >
              <span>Explore Our Products</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
