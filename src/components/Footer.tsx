import React from 'react';
import { Link } from '../context/RouterContext';
import { siteConfig } from '../config/site';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#243551] bg-[#101B2D] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#176B87] text-white">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect x="5" y="5" width="9" height="9" rx="2" fill="#FFFFFF" />
                  <rect x="18" y="5" width="9" height="9" rx="2" fill="#38B6A5" />
                  <rect x="18" y="18" width="9" height="9" rx="2" fill="#0F172A" />
                  <circle cx="9.5" cy="22.5" r="2.5" fill="#38B6A5" />
                </svg>
              </div>
              <span className="font-display text-lg font-extrabold tracking-[0.06em] text-white">
                KARNEXUS
              </span>
            </Link>

            <p className="font-display text-sm font-semibold text-white">
              Engineering Business Systems. Building Connected Enterprises.
            </p>

            <p className="font-mono text-xs text-slate-400 leading-relaxed">
              ERP Engineering · Custom Software · System Integration · Technology Products
            </p>

            <div className="pt-2">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 text-sm text-[#38B6A5] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-white">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Karnexus
                </Link>
              </li>
              <li>
                <Link href="/about#approach" className="hover:text-white transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-white">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/custom-erp-development" className="hover:text-white transition-colors">
                  ERP Engineering
                </Link>
              </li>
              <li>
                <Link href="/odoo-services" className="hover:text-white transition-colors">
                  Odoo Development
                </Link>
              </li>
              <li>
                <Link href="/python-development" className="hover:text-white transition-colors">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link href="/odoo-services#odoo-integrations" className="hover:text-white transition-colors">
                  API &amp; System Integration
                </Link>
              </li>
              <li>
                <Link href="/custom-erp-development#hybrid-erp-integration" className="hover:text-white transition-colors">
                  System Modernization
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-white">
              Products
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products/leadsquared-odoo-connector" className="hover:text-white transition-colors">
                  LeadSquared – Odoo
                </Link>
              </li>
              <li>
                <Link href="/products/kylas-odoo-connector" className="hover:text-white transition-colors">
                  Kylas – Odoo
                </Link>
              </li>
              <li>
                <Link href="/products/freshsales-odoo-connector" className="hover:text-white transition-colors">
                  Freshsales – Odoo
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-white">
              Resources
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/odoo-editions-and-hosting" className="hover:text-white transition-colors">
                  Editions &amp; Hosting Guide
                </Link>
              </li>
              <li>
                <Link href="/odoo-faqs" className="hover:text-white transition-colors">
                  Odoo FAQs
                </Link>
              </li>
              <li>
                <Link href="/odoo-module-support" className="hover:text-white transition-colors">
                  Product Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#243551] pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {currentYear} Karnexus. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
