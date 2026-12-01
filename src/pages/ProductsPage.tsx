import React, { useEffect, useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  PRODUCT_CATEGORIES,
  KARNEXUS_PRODUCTS,
  ProductCategoryId,
} from '../config/products';
import { ArrowRight, CheckCircle2, LifeBuoy, Layers, ShieldCheck } from 'lucide-react';

type FilterId = 'all' | ProductCategoryId;

interface ProductsPageProps {
  odooConnectorsView?: boolean;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ odooConnectorsView = false }) => {
  const { currentSearch } = useRouter();
  const [activeCategory, setActiveCategory] = useState<FilterId>(
    odooConnectorsView ? 'crm' : 'all'
  );

  useEffect(() => {
    const params = new URLSearchParams(currentSearch);
    const cat = params.get('category') as FilterId | null;
    if (cat && ['crm', 'payments', 'logistics', 'communication'].includes(cat)) {
      setActiveCategory(cat);
    } else if (odooConnectorsView) {
      setActiveCategory('crm');
    } else {
      setActiveCategory('all');
    }
  }, [currentSearch, odooConnectorsView]);

  const filteredProducts =
    activeCategory === 'all'
      ? KARNEXUS_PRODUCTS
      : KARNEXUS_PRODUCTS.filter((p) => p.category === activeCategory);

  const getCategoryTitle = (catId: ProductCategoryId) =>
    PRODUCT_CATEGORIES.find((c) => c.id === catId)?.shortTitle || catId;

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              {odooConnectorsView
                ? 'Karnexus Products · Odoo Connectors'
                : 'Karnexus Products · Integration Ecosystem'}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              {odooConnectorsView
                ? 'Odoo Integration Connectors for CRM, Payments & Logistics'
                : 'Commercial Integration Products for Odoo & Enterprise Ecosystems'}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Purpose-built connectors engineered to link Odoo with CRM platforms, payment
              gateways, logistics providers, and business communication channels — built with clean
              mapping, audit logs, and maintainable architecture.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-xs text-slate-400">
              <span>Initial Focus: CRM Connectors</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Targeting Odoo 17.0 &amp; 18.0</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Community &amp; Enterprise</span>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Release Roadmap Note */}
      <section className="bg-white border-b border-slate-200 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm text-slate-600">
          <div className="flex items-start sm:items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-[#101B2D]">Transparent Release Status:</strong> All products
              below display their current development status accurately. Need a connector deployed
              before general release? Engage Karnexus Engineering for early-access or custom build
              delivery.
            </span>
          </div>
          <Link
            href="/contact?service=Odoo%20System%20Integrations"
            className="inline-flex items-center gap-1.5 font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
          >
            <span>Request Early Access</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Category Filter + Product Catalogue */}
      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-2 pb-10 border-b border-slate-200"
            role="tablist"
            aria-label="Filter products by integration category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#101B2D] text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#176B87]/50 hover:text-[#101B2D]'
              }`}
            >
              All Connectors ({KARNEXUS_PRODUCTS.length})
            </button>

            {PRODUCT_CATEGORIES.map((category) => {
              const count = KARNEXUS_PRODUCTS.filter((p) => p.category === category.id).length;
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#101B2D] text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#176B87]/50 hover:text-[#101B2D]'
                  }`}
                >
                  {category.shortTitle} ({count})
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.slug}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between transition hover:border-[#176B87]/50 hover:shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="uppercase tracking-wider text-[#176B87] font-semibold">
                      {getCategoryTitle(product.category)}
                    </span>
                    <span className="text-slate-500">
                      Status: <strong className="text-[#101B2D]">{product.status}</strong>
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-[#101B2D]">
                      {product.name}
                    </h2>
                    {product.priorityNote && (
                      <p className="font-mono text-[11px] text-[#176B87] mt-1">
                        {product.priorityNote}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{product.tagline}</p>

                  <ul className="space-y-2 pt-1 text-xs text-slate-600">
                    {product.plannedCapabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#176B87] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>{product.technicalName}</span>
                    <span>{product.compatibility.editions.replace('Targeting ', '')}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {product.hasDetailPage ? (
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#101B2D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#176B87] whitespace-nowrap"
                      >
                        <span>View Product Specification</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <Link
                        href={`/contact?service=Odoo%20System%20Integrations&product=${encodeURIComponent(product.name)}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#101B2D] transition hover:border-[#176B87] hover:text-[#176B87] whitespace-nowrap"
                      >
                        <span>Inquire / Early Access</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Standards & Module Support Section */}
      <section className="bg-white border-t border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-[#F4F7FA] p-8 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#176B87]">
                <Layers className="h-4 w-4" />
                <span>Product Engineering Standards</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                Built Like Enterprise Software, Not Fragile Scripts
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every Karnexus connector is architected with clean Odoo model inheritance (zero core
                file modifications), configurable field mapping, idempotent duplicate protection,
                rate-limit awareness, and transparent synchronization logs inside the Odoo backend.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact?service=Odoo%20Custom%20Module%20Development"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                >
                  <span>Need a custom connector for another platform?</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#243551] bg-[#101B2D] text-white p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#38B6A5]">
                  <LifeBuoy className="h-4 w-4" />
                  <span>Module Support &amp; Docs</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Existing Odoo Module Customer?
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Report an issue, submit a traceback, request version porting, or ask a setup
                  question through our dedicated Odoo Module Support portal.
                </p>
              </div>
              <Link
                href="/odoo-module-support"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#176B87] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] whitespace-nowrap"
              >
                <span>Open Module Support Portal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
