import React from 'react';
import { Link } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { KARNEXUS_INDUSTRIES } from '../config/industries';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export const IndustriesPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Dark Architectural Hero */}
      <section className="bg-[#101B2D] text-white border-b border-[#243551] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs variant="dark" />
          <div className="max-w-3xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#38B6A5]">
              Industries We Serve
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1] text-balance">
              Systems Designed for Operational Businesses
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We engineer ERP platforms, custom operational software, and system integrations for
              organizations where inventory accuracy, workflow governance, and financial control
              directly drive performance.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Detailed Cards */}
      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {KARNEXUS_INDUSTRIES.map((industry) => (
            <article
              key={industry.id}
              id={industry.id}
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-7 sm:p-9 space-y-6"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between border-b border-slate-100 pb-6">
                <div className="space-y-2 max-w-3xl">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#176B87]">
                    Sector {industry.number}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                    <Link href={industry.path} className="hover:text-[#176B87] transition">
                      {industry.name}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 self-start">
                  <Link
                    href={`/scope-estimator?sector=${industry.id}&goal=${industry.estimatorGoal}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#101B2D] hover:border-[#176B87] hover:text-[#176B87] transition whitespace-nowrap"
                  >
                    <span>Estimate Scope</span>
                  </Link>
                  <Link
                    href={industry.path}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#101B2D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#176B87] transition whitespace-nowrap"
                  >
                    <span>Explore {industry.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-[#F4F7FA]/70 p-5 space-y-3">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#101B2D]">
                    Common Operational Bottlenecks
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-600">
                    {industry.challenges.map((challenge) => (
                      <li key={challenge} className="flex items-start gap-2.5">
                        <AlertCircle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[#176B87]/20 bg-[#176B87]/[0.03] p-5 space-y-3">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#176B87]">
                    Karnexus Engineering Approach
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {industry.solutions.map((solution) => (
                      <li key={solution} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-slate-500">
                <span className="font-semibold text-[#101B2D]">Relevant Capabilities:</span>
                {industry.relevantSystems.map((sys, idx) => (
                  <React.Fragment key={sys}>
                    {idx > 0 && <span aria-hidden="true" className="text-slate-300">·</span>}
                    <span>{sys}</span>
                  </React.Fragment>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#101B2D] text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Operating in a specialized workflow?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Our architecture starts from your operational processes, not rigid industry templates.
            Share your requirements and our engineering team will outline practical options.
          </p>
          <Link
            href="/project-enquiry"
            className="inline-flex items-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D7F9F] transition whitespace-nowrap"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
