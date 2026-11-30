import React, { useState, useEffect, useRef } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { siteConfig } from '../config/site';
import { Menu, X, ChevronDown, ArrowUpRight, Mail } from 'lucide-react';

interface NavSubItem {
  label: string;
  description: string;
  href: string;
}

interface NavGroup {
  id: string;
  label: string;
  href: string;
  items: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'company',
    label: 'Company',
    href: '/about',
    items: [
      {
        label: 'About Karnexus',
        description: 'Our master brand, divisions, and enterprise mission',
        href: '/about',
      },
      {
        label: 'Our Approach',
        description: 'How we align engineering around business operations',
        href: '/about#approach',
      },
      {
        label: 'Engineering Principles',
        description: 'Maintainability, ownership, and architectural discipline',
        href: '/about#principles',
      },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    href: '/custom-erp-development',
    items: [
      {
        label: 'Enterprise ERP Engineering',
        description: 'Custom ERP platforms designed around real operations',
        href: '/custom-erp-development',
      },
      {
        label: 'Odoo Development & Consulting',
        description: 'Implementation, migration, custom modules, and maintenance',
        href: '/odoo-services',
      },
      {
        label: 'Custom Software Development',
        description: 'Python, FastAPI, Django backends, and automation systems',
        href: '/python-development',
      },
      {
        label: 'API & System Integration',
        description: 'Connect ERP, CRM, payment, and logistics platforms',
        href: '/odoo-services#odoo-integrations',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    items: [
      {
        label: 'All Products',
        description: 'Karnexus integration connectors and roadmap',
        href: '/products',
      },
      {
        label: 'LeadSquared – Odoo Connector',
        description: 'CRM acquisition and ERP synchronization (Planned)',
        href: '/products/leadsquared-odoo-connector',
      },
      {
        label: 'Kylas – Odoo Connector',
        description: 'Sales pipeline and Odoo integration (Planned)',
        href: '/products/kylas-odoo-connector',
      },
      {
        label: 'Freshsales – Odoo Connector',
        description: 'Contacts, accounts, and deals synced with Odoo (Planned)',
        href: '/products/freshsales-odoo-connector',
      },
      {
        label: 'Product Support',
        description: 'Submit an Odoo module bug report or enhancement request',
        href: '/odoo-module-support',
      },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    href: '/industries',
    items: [
      {
        label: 'Manufacturing',
        description: 'Production workflows, BOMs, procurement, and reporting',
        href: '/industries#manufacturing',
      },
      {
        label: 'Distribution & Wholesale',
        description: 'Multi-warehouse inventory, orders, and financial control',
        href: '/industries#distribution',
      },
      {
        label: 'Retail & E-commerce',
        description: 'Connected commerce, payments, and fulfillment sync',
        href: '/industries#retail-ecommerce',
      },
      {
        label: 'Professional Services',
        description: 'Project operations, approvals, and automated billing',
        href: '/industries#professional-services',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '/odoo-faqs',
    items: [
      {
        label: 'Odoo Editions & Hosting Guide',
        description: 'Community vs Enterprise and hosting architecture trade-offs',
        href: '/odoo-editions-and-hosting',
      },
      {
        label: 'Odoo ERP FAQs',
        description: 'Answers on migrations, upgrades, licensing, and custom code',
        href: '/odoo-faqs',
      },
      {
        label: 'Odoo Module Support',
        description: 'Technical support portal for Karnexus Odoo Store modules',
        href: '/odoo-module-support',
      },
    ],
  },
];

export const Navbar: React.FC = () => {
  const { currentPath } = useRouter();
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('services');
  const navRef = useRef<HTMLDivElement>(null);

  // Close menus on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close all menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentPath]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isGroupActive = (group: NavGroup) => {
    if (group.id === 'company') return currentPath === '/about';
    if (group.id === 'services') {
      return ['/custom-erp-development', '/odoo-services', '/python-development'].includes(currentPath);
    }
    if (group.id === 'products') return currentPath.startsWith('/products');
    if (group.id === 'industries') return currentPath.startsWith('/industries');
    if (group.id === 'resources') {
      return ['/odoo-editions-and-hosting', '/odoo-faqs', '/odoo-module-support', '/support'].includes(currentPath);
    }
    return false;
  };

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] whitespace-nowrap shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#101B2D] text-[#38B6A5]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect x="5" y="5" width="9" height="9" rx="2" fill="#FFFFFF" />
                <rect x="18" y="5" width="9" height="9" rx="2" fill="#38B6A5" />
                <rect x="18" y="18" width="9" height="9" rx="2" fill="#176B87" />
                <path
                  d="M9.5 14V22.5C9.5 23.6 10.4 24.5 11.5 24.5H15"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="2 2"
                />
                <path d="M14 9.5H18" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                <circle cx="9.5" cy="22.5" r="2.5" fill="#38B6A5" />
              </svg>
            </div>
            <span className="font-display text-lg font-extrabold tracking-[0.06em] text-[#101B2D]">
              KARNEXUS
            </span>
          </Link>

          {/* Zone 2: 5 Clean Single-Line Nav Items with Dropdown Panels */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_GROUPS.map((group) => {
              const active = isGroupActive(group);
              const isOpen = openDropdown === group.id;

              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] rounded ${
                      active || isOpen
                        ? 'text-[#176B87]'
                        : 'text-slate-600 hover:text-[#101B2D]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#176B87]' : 'text-slate-400'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-80 z-50 animate-fade-in">
                      <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                        {group.items.map((item) => (
                          <Link
                            key={item.href + item.label}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#F4F7FA]"
                          >
                            <span className="block text-sm font-semibold text-[#101B2D]">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500 leading-snug">
                              {item.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#101B2D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#176B87] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-[#101B2D] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-nav-panel"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="lg:hidden w-full border-t border-slate-200 bg-white shadow-xl animate-fade-in"
          >
            <nav
              className="flex flex-col p-4 space-y-2 max-h-[calc(100vh-72px)] overflow-y-auto"
              aria-label="Mobile Navigation"
            >
              {NAV_GROUPS.map((group) => {
                const expanded = mobileExpanded === group.id;
                return (
                  <div key={group.id} className="border-b border-slate-100 pb-2">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : group.id)}
                      aria-expanded={expanded}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold text-[#101B2D] hover:bg-[#F4F7FA]"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 transition-transform ${
                          expanded ? 'rotate-180 text-[#176B87]' : ''
                        }`}
                      />
                    </button>

                    {expanded && (
                      <div className="mt-1 space-y-1 pl-3">
                        {group.items.map((item) => (
                          <Link
                            key={item.href + item.label}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-[#F4F7FA] hover:text-[#101B2D]"
                          >
                            <span className="font-medium block">{item.label}</span>
                            <span className="text-xs text-slate-500 block">{item.description}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 space-y-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#101B2D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#176B87] transition-colors"
                >
                  <span>Discuss a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-[#F4F7FA] px-4 py-2.5 text-xs font-medium text-slate-700"
                >
                  <Mail className="h-4 w-4 text-[#176B87]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 top-[62px] z-30 bg-[#101B2D]/40 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
};
