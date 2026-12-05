import React, { useState, useEffect, useRef } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { siteConfig } from '../config/site';
import { MODULE_SUPPORT_ENABLED, PRODUCTS_ENABLED } from '../config/featureFlags';
import { Menu, X, ChevronDown, ArrowUpRight, Mail } from 'lucide-react';

interface NavSubItem {
  label: string;
  description: string;
  href: string;
}

interface NavGroup {
  id: string;
  label: string;
  wide?: boolean;
  items: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'services',
    label: 'Services',
    wide: true,
    items: [
      {
        label: 'Enterprise Software & ERP',
        description: 'Custom ERP platforms, workflow systems, and modernization',
        href: '/services/enterprise-software-development',
      },
      {
        label: 'Custom Software Development',
        description: 'Business portals, internal systems, and SaaS applications',
        href: '/services/custom-software-development',
      },
      {
        label: 'Web Application Development',
        description: 'High-clarity React/TypeScript portals and operational apps',
        href: '/services/web-application-development',
      },
      {
        label: 'Backend & API Engineering',
        description: 'Python, FastAPI, Django, microservices, and async workers',
        href: '/services/backend-api-development',
      },
      {
        label: 'System Integration',
        description: 'ERP, CRM, payment, e-commerce, and logistics connectors',
        href: '/services/system-integration',
      },
      {
        label: 'Cloud & DevOps',
        description: 'Docker infrastructure, CI/CD pipelines, and modernization',
        href: '/services/cloud-devops',
      },
      {
        label: 'Business Automation',
        description: 'Workflow automation, approvals, and reporting pipelines',
        href: '/services/business-process-automation',
      },
      {
        label: 'Odoo Development',
        description: 'Implementation, customization, modules, and migrations',
        href: '/services/odoo-development',
      },
      {
        label: 'Dedicated Development Teams',
        description: 'Long-term engineering pods for startups, agencies, and enterprises',
        href: '/services/dedicated-development-team',
      },
      {
        label: 'View All Services',
        description: 'Explore all primary practices and technology specializations',
        href: '/services',
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    items: [
      {
        label: 'All Industry Solutions',
        description: 'Systems designed for operational businesses across five sectors',
        href: '/solutions',
      },
      {
        label: 'Manufacturing',
        description: 'Production workflows, BOMs, procurement, and quality control',
        href: '/solutions/manufacturing',
      },
      {
        label: 'Distribution & Wholesale',
        description: 'Multi-warehouse inventory, dealer portals, and credit control',
        href: '/solutions/distribution',
      },
      {
        label: 'Retail & E-commerce',
        description: 'Connected storefronts, payment reconciliation, and fulfillment',
        href: '/solutions/retail-ecommerce',
      },
      {
        label: 'Logistics & Fulfillment',
        description: 'Carrier APIs, waybills, tracking webhooks, and PoD billing',
        href: '/solutions/logistics',
      },
      {
        label: 'Professional Services',
        description: 'Project operations, multi-tier approvals, and automated billing',
        href: '/solutions/professional-services',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    items: [
      {
        label: 'All Products',
        description: 'Karnexus commercial integration catalog and roadmap',
        href: '/products',
      },
      {
        label: 'Odoo Connectors',
        description: 'LeadSquared, Kylas, and Freshsales Odoo CRM connectors',
        href: '/products/odoo-connectors',
      },
      {
        label: 'CRM Connectors',
        description: 'Synchronize external CRM leads, contacts, and deals with Odoo',
        href: '/products?category=crm',
      },
      {
        label: 'Payment Integrations',
        description: 'Razorpay, Stripe, Cashfree, and PayU Odoo connectors',
        href: '/products?category=payments',
      },
      {
        label: 'Logistics Integrations',
        description: 'Shiprocket and Delhivery fulfillment connectors',
        href: '/products?category=logistics',
      },
      {
        label: 'Odoo Module Support',
        description: 'Submit a module support ticket, traceback, or enhancement',
        href: '/odoo-module-support',
      },
    ],
  },
  {
    id: 'work-insights',
    label: 'Work & Insights',
    wide: true,
    items: [
      {
        label: 'Solution Blueprints',
        description: 'Reference ERP, integration, and automation architectures',
        href: '/work/solution-blueprints',
      },
      {
        label: 'Case Studies',
        description: 'Confidentiality governance and NDA architecture walkthroughs',
        href: '/work/case-studies',
      },
      {
        label: 'Technical Guides',
        description: 'Django vs FastAPI, REST APIs, webhooks, and Odoo architecture',
        href: '/insights/technical-guides',
      },
      {
        label: 'Business Guides',
        description: 'Custom ERP decisions, SaaS planning, and modernization playbooks',
        href: '/insights/business-guides',
      },
      {
        label: 'All 10 Articles & Guides',
        description: 'Browse the full Karnexus engineering & ERP insights library',
        href: '/insights',
      },
      {
        label: 'Project Scope Estimator',
        description: '5-step interactive architecture brief and delivery estimator',
        href: '/scope-estimator',
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    items: [
      {
        label: 'About Karnexus',
        description: 'Master brand, engineering division, and product vision',
        href: '/about',
      },
      {
        label: 'Our Approach',
        description: 'Six-stage engineering lifecycle from discovery to support',
        href: '/about/our-approach',
      },
      {
        label: 'Engineering Principles',
        description: 'Maintainability, upgrade safety, and transparent delivery',
        href: '/about/engineering-principles',
      },
      {
        label: 'India & Middle East Delivery',
        description: 'GST, UAE/Saudi VAT, ZATCA, Razorpay, PayTabs & Aramex ecosystems',
        href: '/regions/india',
      },
      {
        label: 'Europe & North America Delivery',
        description: 'GDPR-conscious engineering, Stripe/DHL & dedicated remote pods',
        href: '/regions/europe',
      },
      {
        label: 'Contact Us',
        description: MODULE_SUPPORT_ENABLED
          ? 'Direct business contact and Odoo module support access'
          : 'Direct business contact and project consultation',
        href: '/contact',
      },
      ...(!PRODUCTS_ENABLED && MODULE_SUPPORT_ENABLED
        ? [
            {
              label: 'Odoo Module Support',
              description: 'Report an issue, attach a traceback, or enquire about an Odoo Store module',
              href: '/odoo-module-support',
            },
          ]
        : []),
    ],
  },
];

const VISIBLE_NAV_GROUPS: NavGroup[] = PRODUCTS_ENABLED
  ? NAV_GROUPS
  : NAV_GROUPS.filter((group) => group.id !== 'products');

export const Navbar: React.FC = () => {
  const { currentPath } = useRouter();
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('services');
  const navRef = useRef<HTMLDivElement>(null);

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
    if (group.id === 'services') {
      return (
        currentPath.startsWith('/services') ||
        ['/custom-erp-development', '/odoo-services', '/python-development'].includes(currentPath)
      );
    }
    if (group.id === 'solutions') {
      return currentPath.startsWith('/solutions') || currentPath.startsWith('/industries');
    }
    if (group.id === 'products') {
      return (
        currentPath.startsWith('/products') ||
        currentPath === '/odoo-module-support' ||
        currentPath === '/support'
      );
    }
    if (group.id === 'work-insights') {
      return (
        currentPath.startsWith('/work') ||
        currentPath.startsWith('/insights') ||
        currentPath === '/scope-estimator' ||
        ['/odoo-editions-and-hosting', '/odoo-faqs'].includes(currentPath)
      );
    }
    if (group.id === 'company') {
      return (
        currentPath.startsWith('/about') ||
        currentPath.startsWith('/regions') ||
        currentPath === '/contact' ||
        (!PRODUCTS_ENABLED &&
          (currentPath === '/odoo-module-support' || currentPath === '/support'))
      );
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

          {/* Zone 2: Clean Single-Line Nav Groups */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {VISIBLE_NAV_GROUPS.map((group) => {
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
                    aria-haspopup="true"
                    aria-controls={`nav-dropdown-${group.id}`}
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
                    <div
                      id={`nav-dropdown-${group.id}`}
                      className={`absolute top-full pt-2 z-50 animate-fade-in ${
                        group.wide ? 'left-1/2 -translate-x-1/2 w-[560px]' : 'left-0 w-80'
                      }`}
                    >
                      <div
                        className={`rounded-xl border border-slate-200 bg-white p-2.5 shadow-lg ${
                          group.wide ? 'grid grid-cols-2 gap-1' : 'space-y-0.5'
                        }`}
                      >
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
              href="/project-enquiry"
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
              {VISIBLE_NAV_GROUPS.map((group) => {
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
                  href="/project-enquiry"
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
