import React, { useState, useMemo } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { comprehensiveOdooFaqs, siteConfig } from '../config/site';
import {
  HelpCircle,
  Search,
  ChevronDown,
  ArrowRight,
  Server,
  Mail,
} from 'lucide-react';

export const OdooFaqsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'editions-licensing-0': true,
  });

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const expandAll = () => {
    const allKeys: Record<string, boolean> = {};
    comprehensiveOdooFaqs.forEach((cat) => {
      cat.items.forEach((_, idx) => {
        allKeys[`${cat.id}-${idx}`] = true;
      });
    });
    setOpenItems(allKeys);
  };

  const collapseAll = () => {
    setOpenItems({});
  };

  const filteredCategories = useMemo(() => {
    return comprehensiveOdooFaqs
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        if (!searchQuery.trim()) {
          return cat;
        }
        const q = searchQuery.toLowerCase();
        const matchingItems = cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q)
        );
        return {
          ...cat,
          items: matchingItems,
        };
      })
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, searchQuery]);

  const totalQuestionsFound = filteredCategories.reduce(
    (acc, cat) => acc + cat.items.length,
    0
  );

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
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              <span>Odoo Engineering Knowledge Base</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              Frequently Asked Questions About Odoo
            </h1>

            <p className="text-base text-slate-300 leading-relaxed sm:text-lg">
              Direct technical answers on Odoo licensing, implementation timelines, upgrade-safe
              custom module development, database migrations, and Docker cloud hosting.
            </p>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                href="/odoo-editions-and-hosting"
                className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition"
              >
                <Server className="h-4 w-4" aria-hidden="true" />
                <span>Editions, Hosting &amp; TCO Guide</span>
              </Link>
              <Link
                href="/project-enquiry?category=Odoo%20Development"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition"
              >
                <Mail className="h-4 w-4 text-[#38B6A5]" aria-hidden="true" />
                <span>Ask a Technical Question</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Search & Category Filter Navigation */}
      <section className="sticky top-[65px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md py-4 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative max-w-md w-full">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search Odoo FAQs"
                placeholder="Search licensing, migration, accounting, Studio, Docker..."
                className="w-full rounded-lg border border-slate-300 bg-[#F4F7FA] pl-10 pr-14 py-2 text-xs text-[#101B2D] transition placeholder:text-slate-400 focus:bg-white focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#176B87] hover:text-[#101B2D]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Expand / Collapse Controls */}
            <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
              <span className="font-mono tabular-nums text-[#101B2D]">
                {totalQuestionsFound} answers found
              </span>
              <span aria-hidden="true" className="text-slate-300">
                |
              </span>
              <button
                type="button"
                onClick={expandAll}
                className="font-semibold text-[#176B87] hover:text-[#101B2D] underline underline-offset-2"
              >
                Expand all
              </button>
              <span aria-hidden="true" className="text-slate-300">
                |
              </span>
              <button
                type="button"
                onClick={collapseAll}
                className="font-semibold text-slate-600 hover:text-[#101B2D] underline underline-offset-2"
              >
                Collapse all
              </button>
            </div>
          </div>

          {/* Category Filter Strip */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                selectedCategory === 'all'
                  ? 'border-[#101B2D] bg-[#101B2D] text-white'
                  : 'border-slate-200 bg-[#F4F7FA] text-slate-700 hover:border-slate-300 hover:bg-white'
              }`}
            >
              All Topics ({comprehensiveOdooFaqs.reduce((a, c) => a + c.items.length, 0)})
            </button>
            {comprehensiveOdooFaqs.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat.id
                    ? 'border-[#101B2D] bg-[#101B2D] text-white'
                    : 'border-slate-200 bg-[#F4F7FA] text-slate-700 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {cat.category} ({cat.items.length})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FAQ Content Accordions */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          {filteredCategories.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center space-y-4">
              <HelpCircle className="h-10 w-10 text-slate-300 mx-auto" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#101B2D]">
                No matching questions found
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                We couldn&apos;t find an answer matching &ldquo;{searchQuery}&rdquo;. Try terms like
                &ldquo;migration&rdquo;, &ldquo;accounting&rdquo;, &ldquo;hosting&rdquo;, or
                &ldquo;pricing&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="inline-flex rounded-lg bg-[#101B2D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#176B87] transition"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            filteredCategories.map((catGroup, groupIdx) => (
              <div key={catGroup.id} className="space-y-4">
                <div className="border-b border-slate-200 pb-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#176B87]">
                    Topic 0{groupIdx + 1}
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#101B2D] mt-1">
                    {catGroup.category}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">{catGroup.description}</p>
                </div>

                <div className="space-y-3">
                  {catGroup.items.map((item, idx) => {
                    const key = `${catGroup.id}-${idx}`;
                    const isOpen = Boolean(openItems[key]);

                    return (
                      <div
                        key={item.question}
                        className="rounded-xl border border-slate-200 bg-white shadow-2xs transition hover:border-slate-300 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(key)}
                          className="flex w-full items-start justify-between p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#176B87]"
                          aria-expanded={isOpen}
                        >
                          <span className="text-sm font-bold text-[#101B2D] pr-4 leading-snug">
                            {item.question}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 text-slate-400 shrink-0 mt-0.5 transition-transform ${
                              isOpen ? 'rotate-180 text-[#176B87]' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-[#F4F7FA]/50">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 4. Still Have Questions CTA */}
      <section className="py-16 bg-[#101B2D] text-white border-t border-[#243551]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
            Direct Engineering Consultation
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Have a question specific to your Odoo architecture?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Share your current Odoo version, custom module footprint, or integration bottleneck with
            the Karnexus engineering team for an honest technical evaluation.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/project-enquiry?category=Odoo%20Development"
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition"
            >
              <span>Ask Your Technical Question</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${siteConfig.contact.email}?subject=Odoo%20Technical%20Question`}
              className="inline-flex items-center gap-2 rounded-lg border border-[#2C4162] bg-[#16243B] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-[#38B6A5] hover:text-white transition"
            >
              <Mail className="h-4 w-4 text-[#38B6A5]" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
