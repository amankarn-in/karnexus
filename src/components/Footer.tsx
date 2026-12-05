import React from 'react';
import { Link } from '../context/RouterContext';
import { siteConfig } from '../config/site';
import { openConsentPreferences } from '../utils/consent';
import { MODULE_SUPPORT_ENABLED, PRODUCTS_ENABLED } from '../config/featureFlags';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#243551] bg-[#101B2D] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 gap-10 md:grid-cols-2 ${
            PRODUCTS_ENABLED ? 'lg:grid-cols-6' : 'lg:grid-cols-5'
          }`}
        >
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

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-400 leading-relaxed">
              <Link href="/regions/india" className="hover:text-[#38B6A5] transition-colors">
                India
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/regions/middle-east" className="hover:text-[#38B6A5] transition-colors">
                Middle East
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/regions/europe" className="hover:text-[#38B6A5] transition-colors">
                Europe
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/regions/north-america" className="hover:text-[#38B6A5] transition-colors">
                North America
              </Link>
            </div>

            <div className="pt-2 flex flex-col gap-1.5">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 text-sm text-[#38B6A5] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <Link
                href="/project-enquiry"
                className="text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                Submit a Project Enquiry &rarr;
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-white">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link
                  href="/services/enterprise-software-development"
                  className="hover:text-white transition-colors"
                >
                  Enterprise &amp; ERP
                </Link>
              </li>
              <li>
                <Link
                  href="/services/custom-software-development"
                  className="hover:text-white transition-colors"
                >
                  Custom Software
                </Link>
              </li>
              <li>
                <Link
                  href="/services/backend-api-development"
                  className="hover:text-white transition-colors"
                >
                  Backend &amp; APIs
                </Link>
              </li>
              <li>
                <Link
                  href="/services/system-integration"
                  className="hover:text-white transition-colors"
                >
                  System Integration
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cloud-devops"
                  className="hover:text-white transition-colors"
                >
                  Cloud &amp; DevOps
                </Link>
              </li>
              <li>
                <Link
                  href="/services/business-process-automation"
                  className="hover:text-white transition-colors"
                >
                  Business Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/odoo-development"
                  className="hover:text-white transition-colors"
                >
                  Odoo Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/dedicated-development-team"
                  className="hover:text-white transition-colors"
                >
                  Dedicated Teams
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          {PRODUCTS_ENABLED && (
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
                <Link
                  href="/products/odoo-connectors"
                  className="hover:text-white transition-colors"
                >
                  Odoo Connectors
                </Link>
              </li>
              <li>
                <Link
                  href="/products/leadsquared-odoo-connector"
                  className="hover:text-white transition-colors"
                >
                  LeadSquared – Odoo
                </Link>
              </li>
              <li>
                <Link
                  href="/products/kylas-odoo-connector"
                  className="hover:text-white transition-colors"
                >
                  Kylas – Odoo
                </Link>
              </li>
              <li>
                <Link
                  href="/products/freshsales-odoo-connector"
                  className="hover:text-white transition-colors"
                >
                  Freshsales – Odoo
                </Link>
              </li>
              <li>
                <Link
                  href="/products/razorpay-odoo-connector"
                  className="hover:text-white transition-colors"
                >
                  Razorpay – Odoo
                </Link>
              </li>
              <li>
                <Link
                  href="/products/stripe-odoo-connector"
                  className="hover:text-white transition-colors"
                >
                  Stripe – Odoo
                </Link>
              </li>
              <li>
                <Link
                  href="/products/shiprocket-odoo-connector"
                  className="hover:text-white transition-colors"
                >
                  Shiprocket – Odoo
                </Link>
              </li>
              <li>
                <Link
                  href="/odoo-module-support"
                  className="hover:text-white transition-colors"
                >
                  Module Support
                </Link>
              </li>
            </ul>
            </div>
          )}

          {/* Work & Insights */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-white">
              Work &amp; Insights
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link
                  href="/work/solution-blueprints"
                  className="hover:text-white transition-colors"
                >
                  Solution Blueprints
                </Link>
              </li>
              <li>
                <Link href="/work/case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/insights/articles" className="hover:text-white transition-colors">
                  Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/insights/technical-guides"
                  className="hover:text-white transition-colors"
                >
                  Technical Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/insights/business-guides"
                  className="hover:text-white transition-colors"
                >
                  Business Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/odoo-editions-and-hosting"
                  className="hover:text-white transition-colors"
                >
                  Odoo Hosting Guide
                </Link>
              </li>
              <li>
                <Link href="/scope-estimator" className="hover:text-white transition-colors">
                  Scope Estimator
                </Link>
              </li>
              <li>
                <Link href="/odoo-faqs" className="hover:text-white transition-colors">
                  Odoo FAQs
                </Link>
              </li>
            </ul>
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
                <Link href="/about/our-approach" className="hover:text-white transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link
                  href="/about/engineering-principles"
                  className="hover:text-white transition-colors"
                >
                  Engineering Principles
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white transition-colors">
                  Solutions &amp; Industries
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              {!PRODUCTS_ENABLED && MODULE_SUPPORT_ENABLED && (
                <li>
                  <Link href="/odoo-module-support" className="hover:text-white transition-colors">
                    Odoo Module Support
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#243551] pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {currentYear} Karnexus. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <button
              type="button"
              onClick={openConsentPreferences}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <a
              href="/rss.xml"
              className="hover:text-white transition-colors"
            >
              RSS Feed
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
