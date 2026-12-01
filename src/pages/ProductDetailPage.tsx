import React, { useState } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';
import { getProductBySlug, KARNEXUS_PRODUCTS } from '../config/products';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  FileText,
  ChevronDown,
  ChevronUp,
  Layers,
  LifeBuoy,
  RefreshCw,
} from 'lucide-react';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const product = getProductBySlug(slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!product) {
    return (
      <section className="py-24 bg-[#F4F7FA]">
        <div className="mx-auto max-w-2xl px-4 text-center space-y-5">
          <div className="font-mono text-xs uppercase tracking-wider text-[#176B87]">
            Product Not Found
          </div>
          <h1 className="font-display text-3xl font-bold text-[#101B2D]">
            This product specification could not be found.
          </h1>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#176B87] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Products</span>
          </Link>
        </div>
      </section>
    );
  }

  const otherDetailedProducts = KARNEXUS_PRODUCTS.filter(
    (p) => p.hasDetailPage && p.slug !== product.slug
  );

  const categoryLabelMap: Record<typeof product.category, string> = {
    crm: 'Karnexus CRM Connector',
    payments: 'Karnexus Payment Connector',
    logistics: 'Karnexus Logistics Connector',
    communication: 'Karnexus Communication Connector',
  };
  const categoryDescriptorMap: Record<typeof product.category, string> = {
    crm: 'CRM-to-ERP',
    payments: 'payment gateway and reconciliation',
    logistics: 'courier and fulfillment',
    communication: 'business communication',
  };

  const supportLink = `/odoo-module-support?module=${encodeURIComponent(product.technicalName)}&version=18.0`;
  const demoLink = `/contact?service=${encodeURIComponent('Odoo System Integrations')}&product=${encodeURIComponent(product.name)}`;

  return (
    <div className="flex flex-col">
      {/* 1. Product Hero — Midnight Navy */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" className="mb-8" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                <span className="uppercase tracking-[0.14em] text-[#38B6A5]">
                  {categoryLabelMap[product.category]}
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-slate-300">Status: {product.status}</span>
                {product.priorityNote && (
                  <>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <span className="text-slate-400">{product.priorityNote}</span>
                  </>
                )}
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
                {product.name}
              </h1>

              <p className="text-lg font-medium text-[#38B6A5]">{product.headline}</p>

              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                {product.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={demoLink}
                  onClick={() =>
                    trackEvent('product_demo_request', {
                      product_slug: product.slug,
                      source_page: `/products/${product.slug}`,
                      cta_label: 'Request Demo / Early Access',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] whitespace-nowrap"
                >
                  <span>Request Demo / Early Access</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href={supportLink}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-[#1C2D49] whitespace-nowrap"
                >
                  <LifeBuoy className="h-4 w-4 text-[#38B6A5]" />
                  <span>Module Support &amp; Inquiries</span>
                </Link>
              </div>
            </div>

            {/* Right: Clean Architectural Data-Flow Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#243551] bg-[#16243B] p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-[#243551] pb-3.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Connector Architecture
                  </span>
                  <span className="font-mono text-[11px] text-[#38B6A5]">
                    {product.technicalName}
                  </span>
                </div>

                {/* Bidirectional Flow Visual */}
                <div className="grid grid-cols-11 items-center gap-2">
                  <div className="col-span-4 rounded-lg border border-[#243551] bg-[#101B2D] p-3.5 text-center">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      External CRM
                    </div>
                    <div className="font-display text-sm font-bold text-white mt-1">
                      {product.platformName}
                    </div>
                  </div>

                  <div className="col-span-3 flex flex-col items-center justify-center gap-1">
                    <RefreshCw className="h-4 w-4 text-[#38B6A5]" />
                    <span className="font-mono text-[10px] text-slate-400">API / Hooks</span>
                  </div>

                  <div className="col-span-4 rounded-lg border border-[#176B87] bg-[#101B2D] p-3.5 text-center">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#38B6A5]">
                      ERP Core
                    </div>
                    <div className="font-display text-sm font-bold text-white mt-1">
                      Odoo ERP
                    </div>
                  </div>
                </div>

                <dl className="space-y-2.5 pt-2 border-t border-[#243551] text-xs">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-slate-400">Target Versions</dt>
                    <dd className="text-right font-mono text-white">Odoo 17.0 / 18.0</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-slate-400">Interface</dt>
                    <dd className="text-right font-mono text-white">
                      {product.compatibility.apiIntegration}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-slate-400">Deployment</dt>
                    <dd className="text-right text-slate-200">Odoo.sh &amp; Self-Hosted</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Overview & Use Cases */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Product Overview
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                Aligning {product.platformName} Sales Activity with Odoo Operations
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.overview.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 sm:p-7 space-y-4">
                <h3 className="font-display text-lg font-bold text-[#101B2D]">
                  Target Business Use Cases
                </h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  {product.useCases.map((useCase) => (
                    <li key={useCase} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Planned Key Capabilities */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Key Capabilities
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Engineered Integration Features
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Architectural capabilities planned for the {product.name} module.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {product.plannedCapabilities.map((capability, idx) => (
              <div
                key={capability}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5"
              >
                <div className="font-mono text-xs font-semibold text-[#176B87]">
                  CAP-0{idx + 1}
                </div>
                <p className="text-sm font-medium text-[#101B2D] leading-relaxed">{capability}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How It Works — 4 Steps */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Workflow Architecture
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              How It Works
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {product.workflowSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 space-y-3"
              >
                <div className="font-mono text-sm font-bold text-[#176B87]">{step.number}</div>
                <h3 className="font-display text-lg font-bold text-[#101B2D]">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Compatibility, Security & Documentation */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Compatibility Matrix */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-7 space-y-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87]">
                <Layers className="h-4 w-4" />
                <span>Supported Versions &amp; Compatibility</span>
              </div>

              <dl className="divide-y divide-slate-100 text-sm">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#101B2D]">Odoo Versions</dt>
                  <dd className="sm:col-span-2 text-slate-600">
                    {product.compatibility.odooVersions}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#101B2D]">Odoo Editions</dt>
                  <dd className="sm:col-span-2 text-slate-600">
                    {product.compatibility.editions}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#101B2D]">External API</dt>
                  <dd className="sm:col-span-2 text-slate-600">
                    {product.compatibility.apiIntegration}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#101B2D]">Hosting</dt>
                  <dd className="sm:col-span-2 text-slate-600">{product.compatibility.hosting}</dd>
                </div>
              </dl>

              <div className="rounded-lg bg-[#F4F7FA] border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#101B2D]">Pricing &amp; Availability:</strong>{' '}
                {product.pricingNote}
              </div>
            </div>

            {/* Security & Documentation */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-7 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Configuration &amp; Security</span>
                </div>
                <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  {product.securityNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-7 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87]">
                  <FileText className="h-4 w-4" />
                  <span>Planned Documentation Suite</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  {product.documentationSections.map((doc) => (
                    <div
                      key={doc}
                      className="rounded-lg border border-slate-200 bg-[#F4F7FA]/70 px-3.5 py-2 text-xs font-medium text-[#101B2D]"
                    >
                      {doc}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Product FAQ Accordion */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-10">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Technical FAQ
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-bold text-[#101B2D]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-[#176B87] shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other CRM Connectors + Final CTA */}
      <section className="bg-[#101B2D] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-[#243551] pb-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Planning a {product.platformName} – Odoo Integration?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Request early access to this connector or discuss a tailored{' '}
                {categoryDescriptorMap[product.category]} integration with Karnexus Engineering.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href={demoLink}
                className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
              >
                <span>Request Early Access</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={supportLink}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-5 py-3 text-sm font-semibold text-white hover:border-slate-400 transition whitespace-nowrap"
              >
                <span>Technical Support</span>
              </Link>
            </div>
          </div>

          {otherDetailedProducts.length > 0 && (
            <div className="space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-[#38B6A5]">
                Explore Other Odoo Connectors
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {otherDetailedProducts.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/products/${other.slug}`}
                    className="group rounded-xl border border-[#243551] bg-[#16243B] p-5 flex items-center justify-between gap-4 hover:border-[#38B6A5]/60 transition"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {categoryLabelMap[other.category]}
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-white group-hover:text-[#38B6A5] transition">
                        {other.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{other.tagline}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#38B6A5] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
