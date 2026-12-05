/**
 * Centralized, edge-compatible SEO & Schema.org JSON-LD manifest for Karnexus.
 * Consumed by BOTH the React SPA RouterContext (client-side head sync)
 * and the Cloudflare Worker HTMLRewriter (initial HTML crawler & social card meta).
 *
 * IMPORTANT: Keep this file strictly free of DOM/React imports so it bundles into Cloudflare Workers.
 */

import { getServiceBySlug, KARNEXUS_SERVICES } from './services';
import { getProductBySlug, KARNEXUS_PRODUCTS } from './products';
import { PRODUCTS_ENABLED } from './featureFlags';
import { getInsightBySlug, KARNEXUS_INSIGHTS } from './workAndInsights';
import { getIndustryBySlug } from './industries';
import { getRegionBySlug } from './regions';
import { comprehensiveOdooFaqs } from './site';

export const SITE_ORIGIN = 'https://karnexus.com';
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-karnexus.jpg`;
export const OG_IMAGE_ALT = 'Karnexus — Engineering Business Systems. Building Connected Enterprises.';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface RouteSeoMetadata {
  isKnownRoute: boolean;
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  breadcrumbs: BreadcrumbItem[];
  jsonLd: Record<string, unknown>;
}

const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

function buildOrganizationNode(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Karnexus',
    url: SITE_ORIGIN,
    email: 'contact@karnexus.com',
    description:
      'Global software engineering and technology products company specializing in enterprise ERP systems, custom applications, backend APIs, system integration, cloud DevOps, Odoo development, and commercial connectors.',
  };
}

function buildBreadcrumbListNode(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: item.href === '/' ? SITE_ORIGIN : `${SITE_ORIGIN}${item.href}`,
    })),
  };
}

export function normalizePathname(rawPath: string): string {
  const clean = (rawPath || '/').split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.replace(/\/+$/, '');
  }
  return clean || '/';
}

export function resolveRouteSeo(rawPathname: string): RouteSeoMetadata {
  const path = normalizePathname(rawPathname);

  // 1. Homepage
  if (path === '/') {
    return {
      isKnownRoute: true,
      title: 'Karnexus | Engineering Business Systems & Digital Products',
      description:
        'Karnexus builds, integrates, and modernizes enterprise ERP platforms, custom applications, Python APIs, Odoo systems, and commercial integration connectors.',
      canonicalPath: '/',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs: [{ label: 'Home', href: '/' }],
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrganizationNode(),
          {
            '@type': 'WebSite',
            '@id': WEBSITE_ID,
            url: SITE_ORIGIN,
            name: 'Karnexus',
            publisher: { '@id': ORG_ID },
          },
          {
            '@type': 'ProfessionalService',
            '@id': `${SITE_ORIGIN}/#service`,
            name: 'Karnexus Engineering',
            url: SITE_ORIGIN,
            provider: { '@id': ORG_ID },
            areaServed: ['India', 'Middle East', 'Europe', 'North America'],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Software Engineering, ERP & Integration Services',
              itemListElement: KARNEXUS_SERVICES.filter((s) => s.isPrimaryCategory).map((s) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: s.title,
                  url: `${SITE_ORIGIN}${s.path}`,
                },
              })),
            },
          },
        ],
      },
    };
  }

  // 2. Services Hub
  if (path === '/services') {
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
    ];
    return {
      isKnownRoute: true,
      title: 'Software Engineering Services | Karnexus',
      description:
        'Enterprise ERP, custom software, Python & FastAPI backends, system integration, cloud DevOps, business automation, dedicated teams, and Odoo development.',
      canonicalPath: '/services',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrganizationNode(),
          buildBreadcrumbListNode(breadcrumbs),
          {
            '@type': 'CollectionPage',
            name: 'Karnexus Software Engineering Services',
            url: `${SITE_ORIGIN}/services`,
            about: { '@id': ORG_ID },
          },
        ],
      },
    };
  }

  // 3. Individual Service Pages (/services/:slug — includes /services/dedicated-development-team)
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const service = getServiceBySlug(slug);
    if (service) {
      const parentService = service.parentSlug ? getServiceBySlug(service.parentSlug) : undefined;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        ...(parentService
          ? [{ label: parentService.shortTitle, href: parentService.path }]
          : []),
        { label: service.shortTitle, href: service.path },
      ];

      const graph: Record<string, unknown>[] = [
        buildOrganizationNode(),
        buildBreadcrumbListNode(breadcrumbs),
        {
          '@type': 'Service',
          name: service.title,
          serviceType: service.categoryLabel,
          description: service.seoDescription,
          url: `${SITE_ORIGIN}${service.path}`,
          provider: { '@id': ORG_ID },
          areaServed: ['India', 'Middle East', 'Europe', 'North America'],
        },
      ];

      if (service.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }

      return {
        isKnownRoute: true,
        title: service.seoTitle,
        description: service.seoDescription,
        canonicalPath: service.path,
        ogType: 'website',
        ogImage: OG_IMAGE_URL,
        ogImageAlt: `${service.title} — Karnexus`,
        breadcrumbs,
        jsonLd: { '@context': 'https://schema.org', '@graph': graph },
      };
    }
  }

  // 4. Products & Odoo Connectors
  if (path === '/products' || path === '/products/odoo-connectors') {
    const isConnectors = path === '/products/odoo-connectors';
    const breadcrumbs: BreadcrumbItem[] = isConnectors
      ? [
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Odoo Connectors', href: '/products/odoo-connectors' },
        ]
      : [
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
        ];

    return {
      isKnownRoute: true,
      title: isConnectors
        ? 'Odoo Connectors Suite | Karnexus Products'
        : 'Karnexus Products | Commercial Odoo Integration Connectors',
      description: isConnectors
        ? 'Commercial Odoo connectors for LeadSquared, Kylas, Freshsales, payment gateways, and logistics sync workflows with upgrade-safe architecture.'
        : 'Purpose-built commercial Odoo connectors linking CRM platforms, payment gateways, logistics networks, and business communication systems.',
      canonicalPath: path,
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrganizationNode(),
          buildBreadcrumbListNode(breadcrumbs),
          {
            '@type': 'ItemList',
            name: isConnectors ? 'Karnexus Odoo Connectors' : 'Karnexus Software Products',
            itemListElement: KARNEXUS_PRODUCTS.filter((p) => p.hasDetailPage).map((p, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: p.name,
              url: `${SITE_ORIGIN}/products/${p.slug}`,
            })),
          },
        ],
      },
    };
  }

  if (path.startsWith('/products/')) {
    const slug = path.replace('/products/', '');
    const product = getProductBySlug(slug);
    if (product) {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
        { label: product.shortTitle, href: `/products/${product.slug}` },
      ];

      const graph: Record<string, unknown>[] = [
        buildOrganizationNode(),
        buildBreadcrumbListNode(breadcrumbs),
        {
          '@type': 'SoftwareApplication',
          name: product.name,
          applicationCategory: 'BusinessApplication',
          operatingSystem: `Odoo (${product.compatibility.odooVersions})`,
          description: product.tagline,
          url: `${SITE_ORIGIN}/products/${product.slug}`,
          publisher: { '@id': ORG_ID },
        },
      ];

      if (product.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: product.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }

      return {
        isKnownRoute: true,
        title: `${product.name} | Karnexus Products`,
        description: product.tagline,
        canonicalPath: `/products/${product.slug}`,
        ogType: 'website',
        ogImage: OG_IMAGE_URL,
        ogImageAlt: `${product.name} — Karnexus Products`,
        breadcrumbs,
        jsonLd: { '@context': 'https://schema.org', '@graph': graph },
      };
    }
  }

  // 5. Solutions & Industries
  if (path === '/solutions' || path === '/industries') {
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', href: '/' },
      { label: 'Solutions', href: '/solutions' },
    ];
    return {
      isKnownRoute: true,
      title: 'Industry Solutions & Sectors We Serve | Karnexus',
      description:
        'ERP engineering, custom operational software, and system integrations for Manufacturing, Distribution, Retail & E-commerce, Logistics, and Professional Services.',
      canonicalPath: '/solutions',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [buildOrganizationNode(), buildBreadcrumbListNode(breadcrumbs)],
      },
    };
  }

  // 5b. Standalone Industry Solution Landing Pages (/solutions/:slug)
  if (path.startsWith('/solutions/')) {
    const slug = path.replace('/solutions/', '');
    const industry = getIndustryBySlug(slug);
    if (industry) {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/' },
        { label: 'Solutions', href: '/solutions' },
        { label: industry.name, href: industry.path },
      ];

      const graph: Record<string, unknown>[] = [
        buildOrganizationNode(),
        buildBreadcrumbListNode(breadcrumbs),
        {
          '@type': 'Service',
          name: `${industry.name} Software & ERP Engineering`,
          serviceType: 'Industry Software Engineering',
          description: industry.seoDescription,
          url: `${SITE_ORIGIN}${industry.path}`,
          provider: { '@id': ORG_ID },
          areaServed: ['India', 'Middle East', 'Europe', 'North America'],
        },
      ];

      if (industry.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: industry.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }

      return {
        isKnownRoute: true,
        title: industry.seoTitle,
        description: industry.seoDescription,
        canonicalPath: industry.path,
        ogType: 'website',
        ogImage: OG_IMAGE_URL,
        ogImageAlt: `${industry.name} Solutions — Karnexus`,
        breadcrumbs,
        jsonLd: { '@context': 'https://schema.org', '@graph': graph },
      };
    }
  }

  // 5c. Interactive Project Scope Estimator (/scope-estimator)
  if (path === '/scope-estimator') {
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', href: '/' },
      { label: 'Scope Estimator', href: '/scope-estimator' },
    ];

    return {
      isKnownRoute: true,
      title: 'Project Scope & Architecture Estimator | Karnexus',
      description:
        'Answer five operational questions to get an engineering architecture recommendation, Custom vs. Odoo ERP guidance, phased delivery roadmap, and pre-filled project brief.',
      canonicalPath: '/scope-estimator',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: 'Karnexus Interactive Project Scope & Architecture Estimator',
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrganizationNode(),
          buildBreadcrumbListNode(breadcrumbs),
          {
            '@type': 'WebApplication',
            name: 'Karnexus Project Scope & Architecture Estimator',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'All',
            description:
              'Interactive 5-step engineering scope estimator generating phased architecture roadmaps and Custom vs. Odoo ERP recommendations.',
            url: `${SITE_ORIGIN}/scope-estimator`,
            provider: { '@id': ORG_ID },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        ],
      },
    };
  }

  // 5d. Global Regional Capability Pages (/regions/:slug)
  if (path.startsWith('/regions/')) {
    const slug = path.replace('/regions/', '');
    const region = getRegionBySlug(slug);
    if (region) {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/' },
        { label: 'Global Markets', href: '/about' },
        { label: region.shortLabel, href: region.path },
      ];

      const graph: Record<string, unknown>[] = [
        buildOrganizationNode(),
        buildBreadcrumbListNode(breadcrumbs),
        {
          '@type': 'Service',
          name: `Karnexus Software & ERP Engineering — ${region.name}`,
          serviceType: 'Enterprise Software & ERP Engineering',
          description: region.seoDescription,
          url: `${SITE_ORIGIN}${region.path}`,
          provider: { '@id': ORG_ID },
          areaServed: region.areaServed,
        },
      ];

      if (region.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: region.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }

      return {
        isKnownRoute: true,
        title: region.seoTitle,
        description: region.seoDescription,
        canonicalPath: region.path,
        ogType: 'website',
        ogImage: OG_IMAGE_URL,
        ogImageAlt: `${region.name} Software & ERP Engineering — Karnexus`,
        breadcrumbs,
        jsonLd: { '@context': 'https://schema.org', '@graph': graph },
      };
    }
  }

  // 6. Work & Solution Blueprints
  if (path === '/work' || path === '/work/solution-blueprints' || path === '/work/case-studies') {
    const isCaseStudies = path === '/work/case-studies';
    const isBlueprints = path === '/work/solution-blueprints';
    const breadcrumbs: BreadcrumbItem[] =
      path === '/work'
        ? [
            { label: 'Home', href: '/' },
            { label: 'Work', href: '/work' },
          ]
        : [
            { label: 'Home', href: '/' },
            { label: 'Work', href: '/work' },
            {
              label: isCaseStudies ? 'Case Studies' : 'Solution Blueprints',
              href: path,
            },
          ];

    return {
      isKnownRoute: true,
      title: isCaseStudies
        ? 'Case Studies & Confidentiality Policy | Karnexus'
        : isBlueprints
          ? 'Solution Blueprints & Reference Architectures | Karnexus'
          : 'Work & Solution Blueprints | Karnexus',
      description: isCaseStudies
        ? 'How Karnexus protects client confidentiality under NDA alongside representative solution blueprints from our software and ERP engineering practice.'
        : 'Architectural solution blueprints demonstrating how Karnexus designs enterprise ERP platforms, bi-directional CRM connectors, and operational automation.',
      canonicalPath: path,
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [buildOrganizationNode(), buildBreadcrumbListNode(breadcrumbs)],
      },
    };
  }

  // 7. Insights Hubs & Standalone Articles (/insights/:slug)
  if (
    path === '/insights' ||
    path === '/insights/articles' ||
    path === '/insights/technical-guides' ||
    path === '/insights/business-guides'
  ) {
    const isArticles = path === '/insights/articles';
    const isTechnicalGuides = path === '/insights/technical-guides';
    const isBusinessGuides = path === '/insights/business-guides';
    const breadcrumbs: BreadcrumbItem[] =
      path === '/insights'
        ? [
            { label: 'Home', href: '/' },
            { label: 'Insights', href: '/insights' },
          ]
        : [
            { label: 'Home', href: '/' },
            { label: 'Insights', href: '/insights' },
            {
              label: isBusinessGuides
                ? 'Business Guides'
                : isTechnicalGuides
                  ? 'Technical Guides'
                  : 'Articles',
              href: path,
            },
          ];

    return {
      isKnownRoute: true,
      title: isBusinessGuides
        ? 'Business & ERP Strategy Guides | Karnexus Insights'
        : isTechnicalGuides
          ? 'Technical Engineering Guides | Karnexus Insights'
          : isArticles
            ? 'Engineering Articles & Guides | Karnexus Insights'
            : 'Insights, Articles & Technical Guides | Karnexus',
      description:
        'Ten in-depth engineering and business guides covering custom ERP strategy, Django vs. FastAPI, REST APIs, webhooks, Odoo architecture, and SaaS planning.',
      canonicalPath: path,
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrganizationNode(),
          buildBreadcrumbListNode(breadcrumbs),
          {
            '@type': 'ItemList',
            name: 'Karnexus Insights & Technical Guides',
            itemListElement: KARNEXUS_INSIGHTS.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.title,
              url: `${SITE_ORIGIN}/insights/${item.slug}`,
            })),
          },
        ],
      },
    };
  }

  if (path.startsWith('/insights/')) {
    const slug = path.replace('/insights/', '');
    const article = getInsightBySlug(slug);
    if (article) {
      const articleUrl = `${SITE_ORIGIN}/insights/${article.slug}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/' },
        { label: 'Insights', href: '/insights' },
        { label: article.title, href: `/insights/${article.slug}` },
      ];

      return {
        isKnownRoute: true,
        title: article.seoTitle,
        description: article.summary,
        canonicalPath: `/insights/${article.slug}`,
        ogType: 'article',
        ogImage: OG_IMAGE_URL,
        ogImageAlt: article.title,
        breadcrumbs,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationNode(),
            buildBreadcrumbListNode(breadcrumbs),
            {
              '@type': 'Article',
              headline: article.title,
              description: article.summary,
              datePublished: article.publishedDate,
              dateModified: article.updatedDate,
              image: [OG_IMAGE_URL],
              author: { '@id': ORG_ID },
              publisher: { '@id': ORG_ID },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': articleUrl,
              },
              articleSection: article.categoryLabel,
            },
          ],
        },
      };
    }
  }

  // 8. Company / About
  if (
    path === '/about' ||
    path === '/about/our-approach' ||
    path === '/about/engineering-principles'
  ) {
    const isApproach = path === '/about/our-approach';
    const isPrinciples = path === '/about/engineering-principles';
    const breadcrumbs: BreadcrumbItem[] =
      path === '/about'
        ? [
            { label: 'Home', href: '/' },
            { label: 'About Karnexus', href: '/about' },
          ]
        : [
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            {
              label: isApproach ? 'Our Approach' : 'Engineering Principles',
              href: path,
            },
          ];

    return {
      isKnownRoute: true,
      title: isApproach
        ? 'Our Delivery Approach | Karnexus'
        : isPrinciples
          ? 'Engineering Principles | Karnexus'
          : 'About Karnexus | Global Software Engineering & Products',
      description: isApproach
        ? 'Six-stage engineering delivery process from operational discovery and architecture to testing, deployment, and long-term support.'
        : isPrinciples
          ? 'Core principles guiding Karnexus systems: clarity over complexity, upgrade-safe ERP architecture, observable integrations, and transparent communication.'
          : 'Learn how Karnexus combines enterprise software engineering and commercial integration products to build connected, maintainable business systems.',
      canonicalPath: path,
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [buildOrganizationNode(), buildBreadcrumbListNode(breadcrumbs)],
      },
    };
  }

  // 9. Contact, Project Enquiry & Support
  if (path === '/project-enquiry' || path === '/contact') {
    const isEnquiry = path === '/project-enquiry';
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', href: '/' },
      { label: isEnquiry ? 'Project Enquiry' : 'Contact', href: path },
    ];
    return {
      isKnownRoute: true,
      title: isEnquiry
        ? 'Start a Project Enquiry | Karnexus'
        : 'Contact Karnexus | Discuss a Software or ERP Project',
      description:
        'Share your enterprise ERP, custom software, API integration, Odoo development, or connector requirements directly with the Karnexus engineering team.',
      canonicalPath: path,
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrganizationNode(),
          buildBreadcrumbListNode(breadcrumbs),
          {
            '@type': 'ContactPage',
            name: isEnquiry ? 'Karnexus Project Enquiry' : 'Contact Karnexus',
            url: `${SITE_ORIGIN}${path}`,
          },
        ],
      },
    };
  }

  if (path === '/odoo-module-support' || path === '/support') {
    const breadcrumbs: BreadcrumbItem[] = PRODUCTS_ENABLED
      ? [
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Odoo Module Support', href: '/odoo-module-support' },
        ]
      : [
          { label: 'Home', href: '/' },
          { label: 'Odoo Module Support', href: '/odoo-module-support' },
        ];
    return {
      isKnownRoute: true,
      title: 'Odoo Module Support & Enhancement Portal | Karnexus',
      description:
        'Submit installation questions, bug reports, version upgrade inquiries, or custom enhancement requests for Karnexus Odoo modules and connectors.',
      canonicalPath: '/odoo-module-support',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [buildOrganizationNode(), buildBreadcrumbListNode(breadcrumbs)],
      },
    };
  }

  // 10. Legacy Service & Resource Routes (preserved with canonical alignment)
  const legacyRoutes: Record<
    string,
    { title: string; description: string; canonicalPath: string; breadcrumbs: BreadcrumbItem[] }
  > = {
    '/custom-erp-development': {
      title: 'Custom ERP Development & Enterprise Systems | Karnexus',
      description:
        'Bespoke enterprise ERP platforms engineered around real operational workflows, financial controls, and long-term maintainability.',
      canonicalPath: '/services/custom-erp-development',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Custom ERP Development', href: '/services/custom-erp-development' },
      ],
    },
    '/odoo-services': {
      title: 'Odoo Development & Consulting Services | Karnexus',
      description:
        'End-to-end Odoo engineering including implementation, customization, custom module development, version migration, integrations, and Docker hosting.',
      canonicalPath: '/services/odoo-development',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Odoo Development', href: '/services/odoo-development' },
      ],
    },
    '/python-development': {
      title: 'Python, Django & FastAPI Backend Engineering | Karnexus',
      description:
        'Scalable Python, FastAPI, and Django backend systems, REST APIs, webhook integrations, and operational workflow automation.',
      canonicalPath: '/services/python-development',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Python Development', href: '/services/python-development' },
      ],
    },
    '/odoo-editions-and-hosting': {
      title: 'Odoo Editions & Hosting Architecture Guide | Karnexus',
      description:
        'Technical comparison of Odoo Community vs Enterprise editions and hosting models including Odoo Online, Odoo.sh, Docker Cloud VPS, and On-Premise.',
      canonicalPath: '/odoo-editions-and-hosting',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Insights', href: '/insights' },
        { label: 'Odoo Editions & Hosting', href: '/odoo-editions-and-hosting' },
      ],
    },
    '/odoo-faqs': {
      title: 'Odoo ERP Engineering FAQs | Karnexus',
      description:
        'Technical answers on Odoo licensing, custom module upgradeability, migration strategies, hosting trade-offs, and system integrations.',
      canonicalPath: '/odoo-faqs',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Insights', href: '/insights' },
        { label: 'Odoo FAQs', href: '/odoo-faqs' },
      ],
    },
    '/privacy-policy': {
      title: 'Privacy Policy | Karnexus',
      description:
        'How Karnexus collects, protects, and handles project enquiry, attribution, and technical support data.',
      canonicalPath: '/privacy-policy',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Privacy Policy', href: '/privacy-policy' },
      ],
    },
    '/terms-and-conditions': {
      title: 'Terms & Conditions | Karnexus',
      description:
        'Website terms, product roadmap notices, and third-party trademark disclosures for Karnexus.',
      canonicalPath: '/terms-and-conditions',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Terms & Conditions', href: '/terms-and-conditions' },
      ],
    },
  };

  if (legacyRoutes[path]) {
    const entry = legacyRoutes[path];
    const graph: Record<string, unknown>[] = [
      buildOrganizationNode(),
      buildBreadcrumbListNode(entry.breadcrumbs),
    ];

    if (path === '/odoo-faqs') {
      const allQuestions = comprehensiveOdooFaqs.flatMap((cat) => cat.items);
      if (allQuestions.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: allQuestions.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }
    }

    return {
      isKnownRoute: true,
      title: entry.title,
      description: entry.description,
      canonicalPath: entry.canonicalPath,
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      breadcrumbs: entry.breadcrumbs,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': graph,
      },
    };
  }

  // 11. Unknown Route (triggers genuine HTTP 404 at Cloudflare Edge)
  return {
    isKnownRoute: false,
    title: 'Page Not Found (404) | Karnexus',
    description: 'The requested page could not be found on Karnexus.',
    canonicalPath: path,
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    ogImageAlt: OG_IMAGE_ALT,
    breadcrumbs: [{ label: 'Home', href: '/' }],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [buildOrganizationNode()],
    },
  };
}
