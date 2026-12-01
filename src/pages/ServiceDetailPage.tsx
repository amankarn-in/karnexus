import React, { useState } from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';
import { getServiceBySlug, KARNEXUS_SERVICES } from '../config/services';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Layers,
  ShieldCheck,
} from 'lucide-react';

interface ServiceDetailPageProps {
  slug: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug }) => {
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return (
      <section className="py-24 bg-[#F4F7FA]">
        <div className="mx-auto max-w-2xl px-4 text-center space-y-5">
          <div className="font-mono text-xs uppercase tracking-wider text-[#176B87]">
            Service Not Found
          </div>
          <h1 className="font-display text-3xl font-bold text-[#101B2D]">
            The requested engineering service page could not be found.
          </h1>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#176B87] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>View All Services</span>
          </Link>
        </div>
      </section>
    );
  }

  const enquiryHref = `/project-enquiry?category=${encodeURIComponent(service.enquiryCategory)}&service=${encodeURIComponent(service.title)}`;
  const relatedServices = service.relatedSlugs
    .map((s) => KARNEXUS_SERVICES.find((item) => item.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const childServices = KARNEXUS_SERVICES.filter(
    (s) => !s.isPrimaryCategory && s.parentSlug === service.slug
  );

  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" className="mb-8" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs">
                <span className="uppercase tracking-[0.14em] text-[#38B6A5]">
                  {service.categoryLabel}
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-slate-400">Karnexus Engineering</span>
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
                {service.title}
              </h1>

              <p className="text-lg font-medium text-[#38B6A5]">{service.heroHeadline}</p>

              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                {service.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={enquiryHref}
                  onClick={() =>
                    trackEvent('service_cta_click', {
                      source_page: service.path,
                      category: service.enquiryCategory,
                      cta_label: service.ctaLabel,
                      destination: '/project-enquiry',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D7F9F] whitespace-nowrap"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/work/solution-blueprints"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-[#16243B] px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 whitespace-nowrap"
                >
                  <span>Explore Solution Blueprints</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-[#243551] bg-[#16243B] p-6 space-y-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#38B6A5]">
                  <Layers className="h-4 w-4" />
                  <span>Primary Stack</span>
                </div>
                <p className="font-mono text-xs text-slate-200 leading-relaxed">
                  {service.techStack.join(' · ')}
                </p>
                <div className="pt-4 border-t border-[#243551] space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#38B6A5] shrink-0" />
                    <span>Explicit IP ownership &amp; documented Git handover</span>
                  </div>
                  <div className="text-slate-400">
                    Global delivery across India, Middle East, Europe &amp; North America.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Child Specialty Links (if primary category has sub-pages) */}
      {childServices.length > 0 && (
        <section className="bg-white border-b border-slate-200 py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span className="font-mono uppercase tracking-wider text-slate-400">
              Specialized Practices:
            </span>
            {childServices.map((child) => (
              <Link
                key={child.slug}
                href={child.path}
                className="font-semibold text-[#176B87] hover:text-[#101B2D] transition inline-flex items-center gap-1"
              >
                <span>{child.title}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Business Challenges & Deliverables */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-7 space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Operational Challenges We Solve
              </div>
              <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                When Organizations Engage Karnexus
              </h2>
              <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                {service.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-7 space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-[#176B87]">
                Tangible Engineering Deliverables
              </div>
              <h2 className="font-display text-2xl font-bold text-[#101B2D]">
                What Your Team Receives
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Breakdown */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
              Scope &amp; Capabilities
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Core Capabilities in {service.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/60 p-6 space-y-2.5"
              >
                <div className="font-mono text-xs font-semibold text-[#176B87]">
                  0{idx + 1}.
                </div>
                <h3 className="font-display text-lg font-bold text-[#101B2D]">{cap.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      {service.faqs.length > 0 && (
        <section className="bg-[#F4F7FA] border-b border-slate-200 py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-2.5 mb-8">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B87]">
                Common Questions
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-200 px-6">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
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
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Services + Final CTA */}
      <section className="bg-[#101B2D] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-[#243551] pb-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Planning a {service.shortTitle} initiative?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Share your requirements, existing systems, and timeline with the Karnexus
                engineering team for a practical technical assessment.
              </p>
            </div>
            <Link
              href={enquiryHref}
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
            >
              <span>{service.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {relatedServices.length > 0 && (
            <div className="space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-[#38B6A5]">
                Related Engineering Practices
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={rel.path}
                    className="group rounded-xl border border-[#243551] bg-[#16243B] p-5 flex flex-col justify-between gap-3 hover:border-[#38B6A5]/60 transition"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold text-white group-hover:text-[#38B6A5] transition">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{rel.summary}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#38B6A5]">
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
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
