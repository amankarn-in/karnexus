import React from 'react';
import { Link } from '../context/RouterContext';
import { PRODUCTS_ENABLED } from '../config/featureFlags';
import { Home, Mail, Layers, Boxes, Compass, ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-[#F4F7FA] px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="bg-[#101B2D] px-8 py-10 text-center text-white border-b border-[#243551] space-y-3">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#38B6A5]">
            HTTP 404 · Route Not Found
          </div>
          <span className="font-mono text-6xl font-extrabold tracking-tight text-white tabular-nums block">
            404
          </span>
          <h1 className="font-display text-2xl font-bold text-white">
            This Page Could Not Be Located
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
            The URL you requested may have moved or no longer exists. Return home or jump directly
            to one of our engineering hubs below.
          </p>
        </div>

        <div className="p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#176B87] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#12546B] transition"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>

            <Link
              href="/project-enquiry"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#101B2D] hover:border-[#176B87] hover:bg-[#F4F7FA] transition"
            >
              <Mail className="h-4 w-4 text-[#176B87]" aria-hidden="true" />
              <span>Start a Project Enquiry</span>
            </Link>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 text-center mb-4">
              Quick Destinations
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { href: '/services', label: 'Engineering Services', icon: Layers },
                PRODUCTS_ENABLED
                  ? { href: '/products', label: 'Odoo Connectors', icon: Boxes }
                  : { href: '/solutions', label: 'Industry Solutions', icon: Boxes },
                { href: '/scope-estimator', label: 'Scope Estimator', icon: Compass },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F4F7FA] px-3.5 py-2.5 text-xs font-semibold text-[#101B2D] hover:border-[#176B87] hover:bg-white transition"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 text-[#176B87]" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
