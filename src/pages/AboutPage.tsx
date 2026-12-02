import React, { useEffect } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { deliveryProcess, whyWorkWithUs } from '../config/site';
import { PRODUCTS_ENABLED } from '../config/featureFlags';
import {
  ArrowRight,
  Layers,
  Package,
  ShieldCheck,
  Building2,
  Cpu,
  Globe2,
  CheckCircle2,
} from 'lucide-react';

interface AboutPageProps {
  initialSection?: 'approach' | 'principles';
}

const STAKEHOLDERS = [
  {
    role: 'Founders, CEOs & Managing Directors',
    concerns: 'Operational visibility, business scalability, risk reduction, and long-term ROI.',
    delivery:
      'Business-led system architecture aligned to real workflows without unnecessary license bloat or vendor lock-in.',
  },
  {
    role: 'CTOs, CIOs & IT Leaders',
    concerns: 'Code quality, integration reliability, security boundaries, and maintainability.',
    delivery:
      'Modular ERP addons, type-safe Python services, documented APIs, and clean Git-managed deployments.',
  },
  {
    role: 'Operations & Finance Leaders',
    concerns: 'Workflow accuracy, inventory control, financial reconciliation, and executive reporting.',
    delivery:
      'End-to-end process automation connecting sales, fulfillment, and accounting with auditable data flows.',
  },
  {
    role: 'Odoo Ecosystem Buyers & Partners',
    concerns: 'Connector compatibility, clean configuration, clear documentation, and dependable support.',
    delivery:
      'Commercial integration products engineered with structured logs, version discipline, and direct module support.',
  },
];

const ENGINEERING_PRINCIPLES = [
  {
    code: 'PRN-01',
    title: 'Clarity Over Complexity',
    description:
      'Every module, database table, and API boundary should be straightforward to understand, audit, and maintain years after initial deployment.',
  },
  {
    code: 'PRN-02',
    title: 'Upgrade-Safe ERP Architecture',
    description:
      'We build Odoo extensions using clean model and view inheritance — never core file hacks — so future version upgrades remain predictable.',
  },
  {
    code: 'PRN-03',
    title: 'Observable Integrations',
    description:
      'Integrations fail gracefully only when designed for it: idempotent syncs, retry queues, explicit mapping tables, and clear error visibility.',
  },
  {
    code: 'PRN-04',
    title: 'Honest Technical Communication',
    description:
      'No hype, no exaggerated guarantees, and no hidden lock-in. We communicate realistic timelines, trade-offs, and transparent product release status.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ initialSection }) => {
  useEffect(() => {
    if (!initialSection) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(initialSection);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [initialSection]);

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              {initialSection === 'approach'
                ? 'About Karnexus · Our Approach'
                : initialSection === 'principles'
                  ? 'About Karnexus · Engineering Principles'
                  : 'About Karnexus'}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              Engineering Business Systems. Building Connected Enterprises.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {PRODUCTS_ENABLED
                ? 'Karnexus is a global software engineering company focused on enterprise ERP systems, Odoo development, custom software engineering, system integration, and commercial integration products.'
                : 'Karnexus is a global software engineering company focused on enterprise ERP systems, Odoo development, custom software engineering, backend APIs, and resilient system integration.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
              <Link
                href="/about"
                className={`rounded-md border px-3 py-1.5 transition whitespace-nowrap ${
                  !initialSection
                    ? 'border-[#38B6A5] bg-[#16243B] text-[#38B6A5]'
                    : 'border-[#243551] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                Company Overview
              </Link>
              <Link
                href="/about/our-approach"
                className={`rounded-md border px-3 py-1.5 transition whitespace-nowrap ${
                  initialSection === 'approach'
                    ? 'border-[#38B6A5] bg-[#16243B] text-[#38B6A5]'
                    : 'border-[#243551] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                Our Approach
              </Link>
              <Link
                href="/about/engineering-principles"
                className={`rounded-md border px-3 py-1.5 transition whitespace-nowrap ${
                  initialSection === 'principles'
                    ? 'border-[#38B6A5] bg-[#16243B] text-[#38B6A5]'
                    : 'border-[#243551] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                Engineering Principles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two Divisions Overview */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Company Structure
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              {PRODUCTS_ENABLED
                ? 'One Master Brand. Two Complementary Divisions.'
                : 'Focused Enterprise Software & ERP Engineering.'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {PRODUCTS_ENABLED
                ? 'By combining enterprise systems engineering with commercial product development, lessons from real operational deployments continuously inform the reliability of our products — and product discipline strengthens our custom client engineering.'
                : 'Our engineering teams combine deep enterprise ERP domain knowledge with clean Python, React/TypeScript, and cloud architecture so operational software stays maintainable for years.'}
            </p>
          </div>

          <div className={`grid grid-cols-1 gap-6 ${PRODUCTS_ENABLED ? 'md:grid-cols-2' : ''}`}>
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#176B87]">
                  {PRODUCTS_ENABLED ? 'Division 01' : 'Core Practice'}
                </span>
                <Layers className="h-5 w-5 text-[#176B87]" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#101B2D]">
                Karnexus Engineering
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Designs, builds, integrates, and modernizes enterprise ERP platforms, Odoo
                environments, Python/FastAPI/Django backends, and bespoke operational software for
                organizations worldwide.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#176B87] shrink-0" />
                  <span>Enterprise ERP Engineering &amp; Domain Architecture</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#176B87] shrink-0" />
                  <span>Odoo Implementation, Customization &amp; Version Migration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#176B87] shrink-0" />
                  <span>Custom Software, APIs &amp; System Modernization</span>
                </li>
              </ul>
            </div>

            {PRODUCTS_ENABLED && (
              <div className="rounded-xl border border-[#243551] bg-[#101B2D] text-white p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#38B6A5]">
                    Division 02
                  </span>
                  <Package className="h-5 w-5 text-[#38B6A5]" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">Karnexus Products</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Develops commercial integration connectors and ERP modules that link Odoo with
                  external CRM platforms, payment gateways, logistics networks, and business
                  communication tools.
                </p>
                <ul className="space-y-2 pt-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#38B6A5] shrink-0" />
                    <span>Initial CRM Suite: LeadSquared, Kylas, and Freshsales for Odoo</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#38B6A5] shrink-0" />
                    <span>Planned Roadmap: Payment, Logistics &amp; Communication Connectors</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#38B6A5] shrink-0" />
                    <span>Dedicated Module Documentation &amp; Technical Support Portal</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Our Approach (#approach) */}
      <section id="approach" className="scroll-mt-20 bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Our Approach
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              From Operational Discovery to Controlled Production Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {deliveryProcess.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-3"
              >
                <div className="font-mono text-xs font-bold text-[#176B87]">{step.number}</div>
                <h3 className="font-display text-lg font-bold text-[#101B2D]">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Principles (#principles) */}
      <section id="principles" className="scroll-mt-20 bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Engineering Principles
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              How We Design and Build Software
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ENGINEERING_PRINCIPLES.map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 space-y-2.5"
              >
                <div className="font-mono text-xs text-[#176B87] font-semibold">{item.code}</div>
                <h3 className="font-display text-lg font-bold text-[#101B2D]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Core Pillars summary */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87] mb-5">
              <ShieldCheck className="h-4 w-4" />
              <span>What Clients Expect From Karnexus</span>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {whyWorkWithUs.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <h4 className="font-display text-sm font-bold text-[#101B2D]">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who We Partner With */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Stakeholder Alignment
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Built for Technical and Executive Stakeholders
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {STAKEHOLDERS.map((item) => (
              <div
                key={item.role}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-3"
              >
                <div className="flex items-center gap-2.5 text-[#101B2D]">
                  <Building2 className="h-4 w-4 text-[#176B87] shrink-0" />
                  <h3 className="font-display text-base font-bold">{item.role}</h3>
                </div>
                <p className="text-xs text-slate-500">
                  <strong className="text-slate-700">Priorities:</strong> {item.concerns}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">{item.delivery}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 text-xs text-slate-600">
            <div className="rounded-lg border border-slate-200 bg-white p-4 flex items-center gap-3">
              <Globe2 className="h-5 w-5 text-[#176B87] shrink-0" />
              <span>Global remote delivery across India, Middle East, Europe, UK, and North America</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4 flex items-center gap-3">
              <Cpu className="h-5 w-5 text-[#176B87] shrink-0" />
              <span>Full-stack ERP &amp; Python backend engineering without agency handoffs</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4 flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#176B87] shrink-0" />
              <span>Explicit code ownership, documentation, and NDA readiness</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#101B2D] text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Ready to discuss your ERP or software engineering roadmap?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Share your operational goals or integration requirements with the Karnexus engineering
            team.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={PRODUCTS_ENABLED ? '/products' : '/services'}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white hover:border-slate-400 transition whitespace-nowrap"
            >
              <span>{PRODUCTS_ENABLED ? 'Explore Our Products' : 'Explore Our Services'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
