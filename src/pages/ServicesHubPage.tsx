import React from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';
import {
  PRIMARY_SERVICES,
  KARNEXUS_SERVICES,
  CUSTOMER_SEGMENTS,
  TECHNOLOGY_EXPERTISE,
} from '../config/services';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';

export const ServicesHubPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              Karnexus Engineering · Seven Core Practices
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              Software Engineering Services Built for Real Operational Scale
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              From enterprise ERP engineering and Odoo development to custom web applications,
              Python APIs, system integrations, cloud infrastructure, and business automation —
              engineered cleanly from discovery to production.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/project-enquiry"
                onClick={() =>
                  trackEvent('service_cta_click', {
                    source_page: '/services',
                    cta_label: 'Discuss a Project',
                    destination: '/project-enquiry',
                  })
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] whitespace-nowrap"
              >
                <span>Discuss a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work/solution-blueprints"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 whitespace-nowrap"
              >
                <span>View Solution Blueprints</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Seven Primary Service Categories */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Service Catalogue
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Seven Primary Engineering Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRIMARY_SERVICES.map((service) => {
              const subServices = KARNEXUS_SERVICES.filter(
                (s) => !s.isPrimaryCategory && s.parentSlug === service.slug
              );
              return (
                <article
                  key={service.slug}
                  className="rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between transition hover:border-[#176B87]/50 hover:shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#176B87]">
                        {service.number}.
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {service.enquiryCategory}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#101B2D]">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>

                    <ul className="space-y-2 pt-1 text-xs text-slate-700">
                      {service.capabilities.map((cap) => (
                        <li key={cap.title} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#176B87] shrink-0 mt-0.5" />
                          <span>{cap.title}</span>
                        </li>
                      ))}
                    </ul>

                    {subServices.length > 0 && (
                      <div className="pt-3 border-t border-slate-100">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2">
                          Dedicated Practice Pages
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#176B87]">
                          {subServices.map((sub) => (
                            <Link
                              key={sub.slug}
                              href={sub.path}
                              className="hover:text-[#101B2D] underline underline-offset-2 transition"
                            >
                              {sub.shortTitle}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={service.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101B2D] hover:text-[#176B87] transition"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <Link
                      href={`/project-enquiry?category=${encodeURIComponent(service.enquiryCategory)}`}
                      className="text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition whitespace-nowrap"
                    >
                      {service.ctaLabel}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Segments & Intent Mapping */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Who We Partner With
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Structured Delivery Across Six Customer Profiles
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CUSTOMER_SEGMENTS.map((seg) => (
              <div
                key={seg.code}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="font-mono text-[11px] font-semibold text-[#176B87]">
                    {seg.code}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#101B2D]">{seg.name}</h3>
                  <p className="text-sm font-medium text-slate-800">{seg.message}</p>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {seg.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2">
                        <span className="text-[#176B87]" aria-hidden="true">·</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <Link
                    href={seg.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:text-[#101B2D] transition"
                  >
                    <span>{seg.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Technology Stack */}
      <section className="bg-[#101B2D] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#38B6A5]">
                <Layers className="h-4 w-4" />
                <span>Technology Expertise</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Proven Production Technologies Used by Our Engineering Team
              </h2>
            </div>

            <Link
              href="/project-enquiry"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-lg bg-[#176B87] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
            >
              <span>Start a Technical Discussion</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNOLOGY_EXPERTISE.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-[#243551] bg-[#16243B] p-6 space-y-3"
              >
                <h3 className="font-display text-base font-bold text-white">{group.category}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{group.summary}</p>
                <div className="pt-2 border-t border-[#243551] font-mono text-xs text-slate-200 leading-relaxed">
                  {group.items.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
