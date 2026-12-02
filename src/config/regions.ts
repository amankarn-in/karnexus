/**
 * Regional market capability specifications for Karnexus (4 target global markets).
 * Strictly honors Karnexus brand governance: communicates real remote global delivery,
 * regional API/compliance familiarity, and working-hour overlap without unsupported
 * claims about local physical offices, headcount, or certifications.
 *
 * IMPORTANT: Keep strictly free of DOM/React imports so Cloudflare Worker Edge SEO can import it.
 */

import { PRODUCTS_ENABLED } from './featureFlags';

export interface RegionEcosystemGroup {
  category: string;
  items: string[];
}

export interface RegionCapabilityCard {
  title: string;
  description: string;
  href: string;
}

export interface RegionFaqItem {
  question: string;
  answer: string;
}

export interface RegionSpec {
  slug: string;
  path: string;
  number: string;
  name: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  areaServed: string[];
  heroHeadline: string;
  summary: string;
  collaborationWindow: string;
  defaultCountryHint: string;
  deliveryPosture: string;
  ecosystemGroups: RegionEcosystemGroup[];
  priorityCapabilities: RegionCapabilityCard[];
  recommendedInsightSlugs: string[];
  faqs: RegionFaqItem[];
}

export const KARNEXUS_REGIONS: RegionSpec[] = [
  {
    slug: 'india',
    path: '/regions/india',
    number: '01',
    name: 'India',
    shortLabel: 'India',
    seoTitle: 'Enterprise ERP, Odoo & Custom Software Engineering in India | Karnexus',
    seoDescription:
      'Custom ERP engineering, Odoo GST and e-Invoicing workflows, Razorpay/Shiprocket integrations, and LeadSquared/Kylas CRM connectors engineered for Indian businesses.',
    areaServed: ['India'],
    heroHeadline: 'Connected ERP, GST-ready operations, and integrations for Indian enterprises.',
    summary:
      'We engineer custom ERP platforms, upgrade-safe Odoo deployments, and resilient API integrations aligned with Indian GST e-invoicing, payment gateways, courier aggregators, and high-growth sales CRMs.',
    collaborationWindow: 'Full IST Business Hours (UTC+5:30) · Direct Engineering Communication',
    defaultCountryHint: 'India',
    deliveryPosture:
      'Direct collaboration with Karnexus solution architects and engineers across discovery workshops, iterative staging reviews, and production cutover.',
    ecosystemGroups: [
      {
        category: 'Tax & Compliance Workflows',
        items: [
          'GST multi-state invoicing, HSN/SAC mapping & credit notes',
          'IRP e-Invoice & e-Way Bill API workflow integration',
          'TDS / TCS ledger rules & audit-ready accounting trails',
        ],
      },
      {
        category: 'Payments & Banking',
        items: [
          'Razorpay, Cashfree & PayU webhook reconciliation',
          'Automated payout fee matching & refund journal entries',
          'UPI / NEFT / RTGS receivable tracking & credit limits',
        ],
      },
      {
        category: 'Logistics & CRM Ecosystem',
        items: [
          'Shiprocket, Delhivery & Blue Dart AWB + tracking webhooks',
          'LeadSquared, Kylas & Freshsales bi-directional Odoo CRM connectors',
          'WhatsApp Business API order & dispatch alerts',
        ],
      },
    ],
    priorityCapabilities: [
      {
        title: 'Enterprise ERP & Custom Operations Software',
        description:
          'Custom PostgreSQL/FastAPI ERPs or Odoo 17/18 systems for multi-plant manufacturers and multi-branch distributors.',
        href: '/services/enterprise-software-development',
      },
      {
        title: PRODUCTS_ENABLED
          ? 'Odoo Implementation, Customization & Connectors'
          : 'Odoo Implementation & Customization',
        description: PRODUCTS_ENABLED
          ? 'Upgrade-safe Odoo modules paired with LeadSquared, Kylas, and Freshsales connectors built with external-ID deduplication.'
          : 'Upgrade-safe Odoo implementations, custom modules, GST workflows, and external CRM/API integrations built with deterministic deduplication.',
        href: PRODUCTS_ENABLED ? '/products/odoo-connectors' : '/services/odoo-development',
      },
      {
        title: 'E-Commerce, Payment & Courier Integration',
        description:
          'Decoupled FastAPI integration middleware synchronizing Shopify/WooCommerce, payment settlements, and courier PoD.',
        href: '/services/system-integration',
      },
      {
        title: 'B2B Dealer & Customer Portals',
        description:
          'Custom React/TypeScript portals letting distributors place repeat orders and inspect GST statements without per-seat ERP fees.',
        href: '/services/web-application-development',
      },
    ],
    recommendedInsightSlugs: [
      'when-to-build-a-custom-erp',
      'how-to-integrate-crm-and-erp-systems',
      'odoo-integration-architecture-best-practices',
    ],
    faqs: [
      {
        question: 'Can Karnexus integrate Indian GST e-Invoicing and e-Way Bills with custom ERP or Odoo?',
        answer:
          'Yes. We design clean API integrations with NIC/GSP endpoints so IRN generation, QR codes, and e-Way Bill numbers attach directly to verified invoices and delivery orders with clear error handling.',
      },
      {
        question: 'Do you support Indian payment gateways and shipping aggregators like Razorpay and Shiprocket?',
        answer:
          'Yes. We engineer HMAC-verified webhook gateways for Razorpay, Cashfree, Shiprocket, and Delhivery—keeping order dispatch, COD remittance reconciliation, and ERP accounting synchronized cleanly.',
      },
      {
        question: 'Should growing Indian distributors choose Odoo Community, Enterprise, or a Custom ERP?',
        answer:
          'It depends on user count and proprietary workflows. We evaluate 3-to-5 year per-seat licensing against customization needs during discovery and recommend Community, Enterprise, Custom, or a Hybrid architecture transparently.',
      },
    ],
  },
  {
    slug: 'middle-east',
    path: '/regions/middle-east',
    number: '02',
    name: 'Middle East (UAE & GCC)',
    shortLabel: 'Middle East',
    seoTitle: 'ERP, Odoo & System Integration Engineering for UAE & GCC | Karnexus',
    seoDescription:
      'Custom business software, multi-entity ERP, UAE VAT & Saudi ZATCA Phase 2 readiness, PayTabs/Aramex API integrations, and Odoo engineering for Middle East enterprises.',
    areaServed: ['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain'],
    heroHeadline: 'Multi-entity ERP, trading systems, and integrations for UAE & GCC businesses.',
    summary:
      'We partner with trading groups, distributors, logistics operators, and service enterprises across the UAE, Saudi Arabia, and the wider GCC to engineer multi-currency ERP platforms, portals, and regional integrations.',
    collaborationWindow: 'Full GST / AST Overlap (UTC+3 / UTC+4) · Real-Time Working Alignment',
    defaultCountryHint: 'United Arab Emirates',
    deliveryPosture:
      'Remote global software engineering with full daily working-hour overlap across Dubai, Abu Dhabi, Riyadh, and Doha—structured around documented milestones and direct architect communication.',
    ecosystemGroups: [
      {
        category: 'GCC Tax & E-Invoicing Readiness',
        items: [
          'UAE & GCC 5% / 15% VAT multi-company reporting structures',
          'Saudi ZATCA Phase 2 (Fatoora) XML / QR integration architecture',
          'Multi-currency AED, SAR, QAR & USD consolidation ledgers',
        ],
      },
      {
        category: 'Regional Payments & Commerce',
        items: [
          'PayTabs, Telr, Checkout.com & Stripe MENA payment integrations',
          'Omnichannel storefront and showroom POS inventory synchronization',
          'Automated B2B credit aging & multi-tier approval governance',
        ],
      },
      {
        category: 'Logistics & Distribution',
        items: [
          'Aramex, SMSA, DHL & regional freight carrier API connectors',
          'Multi-warehouse stock allocation, landed-cost & batch traceability',
          'B2B wholesale ordering portals with custom pricing tiers',
        ],
      },
    ],
    priorityCapabilities: [
      {
        title: 'Multi-Entity ERP & Distribution Systems',
        description:
          'Structured inventory, procurement, landed-cost accounting, and consolidated executive BI across trading subsidiaries.',
        href: '/services/enterprise-software-development',
      },
      {
        title: 'Odoo Implementation & Version Migration',
        description:
          'Clean Odoo 17/18 implementations, upgrade-safe Arabic/English bilingual custom modules, and controlled staging migrations.',
        href: '/services/odoo-development',
      },
      {
        title: 'Carrier, Payment & CRM System Integration',
        description:
          'Idempotent FastAPI middleware linking external CRMs, regional payment gateways, and courier tracking into your ERP core.',
        href: '/services/system-integration',
      },
      {
        title: 'Multi-Tier Financial Approval Automation',
        description:
          'Cost-center and amount-threshold purchase approval workflows eliminating unstructured email sign-off chains.',
        href: '/services/business-process-automation',
      },
    ],
    recommendedInsightSlugs: [
      'custom-erp-vs-off-the-shelf-erp',
      'how-webhooks-support-business-integrations',
      'planning-application-modernization-project',
    ],
    faqs: [
      {
        question: 'How does Karnexus handle collaboration with teams in Dubai, Riyadh, and the wider GCC?',
        answer:
          'Our engineering schedule overlaps across virtually the entire UAE and Saudi business day (only 1.5 to 2.5 hours difference), enabling live discovery workshops, sprint demos, and responsive technical support.',
      },
      {
        question: 'Can you architect multi-company and multi-currency ERP workflows for GCC trading groups?',
        answer:
          'Yes. We design clean multi-entity data boundaries with inter-company transactions, landed-cost allocation, currency revaluation, and isolated PostgreSQL BI views for consolidated group reporting.',
      },
      {
        question: 'Do you work under mutual NDA for enterprise and family-group projects?',
        answer:
          'Yes. Every engagement can begin under mutual NDA, with 100% source-code ownership transferred to your organization and strict confidentiality governance.',
      },
    ],
  },
  {
    slug: 'europe',
    path: '/regions/europe',
    number: '03',
    name: 'Europe & UK',
    shortLabel: 'Europe',
    seoTitle: 'Custom Software, Python APIs & Odoo Engineering for Europe & UK | Karnexus',
    seoDescription:
      'Maintainable Python/FastAPI backends, custom business applications, GDPR-conscious architecture, and dedicated Odoo engineering partnerships for European companies.',
    areaServed: ['United Kingdom', 'Germany', 'Netherlands', 'France', 'Switzerland', 'European Union'],
    heroHeadline: 'Maintainable Python backends, ERP systems, and dedicated teams for Europe & UK.',
    summary:
      'We work with European enterprises, mid-market operators, and technology consultancies seeking clean software architecture, GDPR-conscious data engineering, multi-entity Odoo systems, and dependable long-term engineering capacity.',
    collaborationWindow: '4–5 Hours Daily CET / GMT Overlap · Structured Git & Sprint Cadence',
    defaultCountryHint: 'United Kingdom',
    deliveryPosture:
      'Remote global software engineering aligned with European engineering standards—clean pull requests, automated tests, EU-region cloud hosting compatibility, and explicit IP ownership.',
    ecosystemGroups: [
      {
        category: 'Data Privacy & European Standards',
        items: [
          'GDPR-conscious data minimization, audit trails & retention controls',
          'EU-hosted cloud deployment (AWS eu-central, Hetzner, DigitalOcean EU)',
          'Multi-country EU VAT & SEPA financial workflow integrations',
        ],
      },
      {
        category: 'Payments & Commerce APIs',
        items: [
          'Stripe, Adyen, Mollie & GoCardless webhook pipelines',
          'Shopify, Shopware & WooCommerce ERP inventory connectors',
          'DHL, DPD & GLS carrier tracking and dispatch automation',
        ],
      },
      {
        category: 'Backend & Agency Delivery',
        items: [
          'Python FastAPI & Django API engineering with OpenAPI contracts',
          'Upgrade-safe Odoo 17/18 module development & migrations',
          'Confidential white-label engineering pods for digital agencies',
        ],
      },
    ],
    priorityCapabilities: [
      {
        title: 'Python, Django & FastAPI Backend Engineering',
        description:
          'Well-tested REST APIs, microservices, async job pipelines, and PostgreSQL data layers engineered for long-term maintainability.',
        href: '/services/backend-api-development',
      },
      {
        title: 'Dedicated Development Teams & Agency Partnerships',
        description:
          'Embedded Python, React/TypeScript, and Odoo engineers working directly inside your GitHub/GitLab and Jira/Linear workflows.',
        href: '/services/dedicated-development-team',
      },
      {
        title: 'Legacy Software Modernization & Docker DevOps',
        description:
          'Incremental strangler-pattern migration from fragile legacy software to containerized, CI/CD-backed cloud platforms.',
        href: '/services/application-modernization',
      },
      {
        title: 'Odoo ERP Engineering & Custom Integrations',
        description:
          'Clean model inheritance, European accounting/warehouse integrations, and dry-run verified Odoo version upgrades.',
        href: '/services/odoo-development',
      },
    ],
    recommendedInsightSlugs: [
      'django-vs-fastapi-for-business-applications',
      'designing-reliable-rest-apis',
      'planning-application-modernization-project',
    ],
    faqs: [
      {
        question: 'Can our application and database remain hosted strictly within EU or UK cloud regions?',
        answer:
          'Yes. Every custom platform and self-hosted Odoo stack we engineer is containerized with Docker and deployed directly into your chosen AWS Europe, Azure UK/EU, Hetzner, or private cloud account.',
      },
      {
        question: 'How do working hours overlap with UK and Central European engineering teams?',
        answer:
          'We maintain 4 to 5 hours of daily real-time overlap with GMT and CET teams for daily standups, architecture reviews, and live sprint demos, supplemented by clean async Git PR documentation.',
      },
      {
        question: 'Do you support European consultancies and Odoo partners with dedicated engineering capacity?',
        answer:
          'Yes. We regularly partner under mutual NDA with technology agencies and software firms to supply senior Python, integration, and Odoo module engineering without rotating junior staff.',
      },
    ],
  },
  {
    slug: 'north-america',
    path: '/regions/north-america',
    number: '04',
    name: 'North America (US & Canada)',
    shortLabel: 'North America',
    seoTitle: 'Custom SaaS, ERP & API Engineering for North America | Karnexus',
    seoDescription:
      'Custom web applications, B2B SaaS engineering, legacy ERP modernization, Stripe/FedEx API integrations, and dedicated Python/React teams for US and Canadian companies.',
    areaServed: ['United States', 'Canada'],
    heroHeadline: 'Custom SaaS platforms, system integrations, and ERP engineering for North America.',
    summary:
      'We help US and Canadian startups, growing operational businesses, and software companies design, build, and integrate dependable web applications, Python APIs, and modernized business systems with transparent delivery.',
    collaborationWindow: 'Morning EST / CST Live Overlap · High-Clarity Async Git & Linear Workflows',
    defaultCountryHint: 'United States',
    deliveryPosture:
      'Remote global engineering structured for US and Canadian leadership—fixed morning overlap for sprint planning and architecture demos, comprehensive written specs, and full IP ownership.',
    ecosystemGroups: [
      {
        category: 'SaaS & Product Architecture',
        items: [
          'Multi-tenant PostgreSQL + FastAPI / Django SaaS backends',
          'React / TypeScript operational dashboards & customer portals',
          'Docker CI/CD pipelines deployed to AWS, GCP, or Cloudflare',
        ],
      },
      {
        category: 'North American Integrations',
        items: [
          'Stripe, Authorize.Net & QuickBooks/ERP financial sync',
          'HubSpot, Salesforce & Freshsales CRM-to-operations pipelines',
          'FedEx, UPS, ShipStation & 3PL warehouse API orchestration',
        ],
      },
      {
        category: 'Modernization & Dedicated Pods',
        items: [
          'Replacing brittle spreadsheets & legacy desktop ERPs incrementally',
          'Dedicated Python, React & Odoo engineers embedded in your sprints',
          'Security-first API design, RBAC & automated test coverage',
        ],
      },
    ],
    priorityCapabilities: [
      {
        title: 'Custom Web Applications & SaaS Product Engineering',
        description:
          'Take a B2B SaaS platform or customer portal from clean architecture specification to production launch with zero vendor lock-in.',
        href: '/services/saas-development',
      },
      {
        title: 'Enterprise ERP & Legacy System Modernization',
        description:
          'Modernize aging inventory, order-to-cash, and reporting systems modularly without halting day-to-day operations.',
        href: '/services/custom-erp-development',
      },
      {
        title: 'Third-Party API & Webhook Integration Engineering',
        description:
          'Connect CRMs, storefronts, payment processors, and 3PL carriers via idempotent middleware with dead-letter recovery.',
        href: '/services/api-integration',
      },
      {
        title: 'Dedicated Engineering Partnerships',
        description:
          'Scale senior Python, React, and Odoo capacity smoothly without months-long hiring cycles or agency handoff friction.',
        href: '/services/dedicated-development-team',
      },
    ],
    recommendedInsightSlugs: [
      'how-to-plan-a-custom-saas-product',
      'common-challenges-third-party-api-integration',
      'django-vs-fastapi-for-business-applications',
    ],
    faqs: [
      {
        question: 'How does Karnexus manage time-zone collaboration with US and Canadian teams?',
        answer:
          'We align overlapping windows during North American mornings (EST/CST) for architecture discussions, standups, and weekly demos—while keeping code reviews, PRs, and issue tracking completely transparent asynchronously.',
      },
      {
        question: 'Who owns the source code, cloud accounts, and intellectual property?',
        answer:
          'Your company retains 100% ownership of all custom source code, database schemas, infrastructure scripts, and cloud accounts from day one.',
      },
      {
        question: 'Can we start with a focused discovery or pilot phase before a larger commitment?',
        answer:
          'Yes. Most North American clients begin with a focused 2-to-4 week architecture blueprint, integration pilot, or Phase 1 MVP sprint to validate code quality and communication cadence before expanding scope.',
      },
    ],
  },
];

export function getRegionBySlug(slug: string): RegionSpec | undefined {
  return KARNEXUS_REGIONS.find((region) => region.slug === slug);
}
