/**
 * Phase 1 Service Architecture Catalog for Karnexus.
 * Covers all 7 primary service categories, related specialty pages,
 * customer segment mapping, technology expertise, and the 11 enquiry categories.
 */

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageSpec {
  slug: string;
  path: string;
  legacyAlias?: string;
  number?: string;
  isPrimaryCategory: boolean;
  parentSlug?: string;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  summary: string;
  ctaLabel: string;
  enquiryCategory: string;
  challenges: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  deliverables: string[];
  techStack: string[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const PROJECT_ENQUIRY_CATEGORIES = [
  'Enterprise Software / ERP',
  'Custom Software',
  'Web Application / SaaS',
  'Backend / API Development',
  'System Integration',
  'Cloud / DevOps',
  'Business Automation',
  'Odoo Development',
  'Odoo Store Module Support / Enquiry',
  'Dedicated Development Team',
  'Technology Product Enquiry',
  'Other',
] as const;

export type ProjectEnquiryCategory = (typeof PROJECT_ENQUIRY_CATEGORIES)[number];

export interface CustomerSegment {
  code: string;
  name: string;
  requirements: string[];
  message: string;
  ctaLabel: string;
  href: string;
  enquiryCategory: ProjectEnquiryCategory;
}

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    code: 'SEG-A',
    name: 'Enterprise Businesses',
    requirements: [
      'Enterprise ERP systems & process automation',
      'Custom business applications & legacy modernization',
      'Complex multi-system integrations',
    ],
    message: 'Engineering reliable software systems for complex business operations.',
    ctaLabel: 'Discuss an Enterprise Project',
    href: '/services/enterprise-software-development',
    enquiryCategory: 'Enterprise Software / ERP',
  },
  {
    code: 'SEG-B',
    name: 'Growing Businesses',
    requirements: [
      'Custom business software & operational dashboards',
      'Web applications & ERP customization',
      'Workflow and approval automation',
    ],
    message: 'Build software around the way your business actually works.',
    ctaLabel: 'Get a Project Estimate',
    href: '/services/custom-software-development',
    enquiryCategory: 'Custom Software',
  },
  {
    code: 'SEG-C',
    name: 'Startups & Product Companies',
    requirements: [
      'SaaS applications & MVP engineering',
      'Scalable backend architecture & REST APIs',
      'Production-ready product engineering',
    ],
    message: 'Turn product ideas into reliable, production-ready software.',
    ctaLabel: 'Discuss Your Product',
    href: '/services/saas-development',
    enquiryCategory: 'Web Application / SaaS',
  },
  {
    code: 'SEG-D',
    name: 'Technology Companies & Agencies',
    requirements: [
      'Backend & API engineering capacity',
      'Dedicated engineering partnerships',
      'White-label and long-term system delivery',
    ],
    message: 'Extend your engineering capacity with dependable software development.',
    ctaLabel: 'Discuss a Partnership',
    href: '/services/dedicated-development-team',
    enquiryCategory: 'Dedicated Development Team',
  },
  {
    code: 'SEG-E',
    name: 'Businesses Requiring Integrations',
    requirements: [
      'CRM, ERP, payment & e-commerce sync',
      'Logistics & third-party API connectors',
      'Webhook reliability & data synchronization',
    ],
    message: 'Connect your business systems and automate the flow of information.',
    ctaLabel: 'Request an Integration Assessment',
    href: '/services/system-integration',
    enquiryCategory: 'System Integration',
  },
  {
    code: 'SEG-F',
    name: 'Odoo Customers',
    requirements: [
      'Odoo implementation, custom modules & upgrades',
      'API integrations & version migrations',
      'Commercial CRM & ecosystem connectors',
    ],
    message: 'Extend Odoo with custom engineering and reliable integrations.',
    ctaLabel: 'Discuss an Odoo Project',
    href: '/services/odoo-development',
    enquiryCategory: 'Odoo Development',
  },
];

export interface TechStackGroup {
  category: string;
  summary: string;
  items: string[];
}

export const TECHNOLOGY_EXPERTISE: TechStackGroup[] = [
  {
    category: 'Backend & API Engineering',
    summary: 'High-integrity business logic, asynchronous workers, and type-safe APIs.',
    items: ['Python', 'FastAPI', 'Django', 'Django REST Framework', 'Node.js', 'REST & Webhooks', 'Celery & Redis'],
  },
  {
    category: 'ERP & Business Platforms',
    summary: 'Modular ERP extensions, upgrade-safe architecture, and core customization.',
    items: ['Odoo 15–18 (Community & Enterprise)', 'Odoo OWL', 'QWeb Reports', 'XML-RPC / JSON-RPC', 'Custom ERP Cores'],
  },
  {
    category: 'Frontend & Web Portals',
    summary: 'Operational dashboards, customer portals, and SaaS interfaces.',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Responsive B2B Portals'],
  },
  {
    category: 'Data, Cloud & Infrastructure',
    summary: 'Relational data modeling, containerized deployment, and edge reliability.',
    items: ['PostgreSQL', 'Docker & Docker Compose', 'NGINX', 'Linux / VPS', 'CI/CD Pipelines', 'Cloudflare Workers & Pages'],
  },
];

export const KARNEXUS_SERVICES: ServicePageSpec[] = [
  // 1. Enterprise Software & ERP
  {
    slug: 'enterprise-software-development',
    path: '/services/enterprise-software-development',
    number: '01',
    isPrimaryCategory: true,
    categoryLabel: 'Enterprise Software & ERP',
    title: 'Enterprise Software & ERP',
    shortTitle: 'Enterprise Software & ERP',
    seoTitle: 'Enterprise Software & ERP Engineering | Karnexus',
    seoDescription:
      'Enterprise software development, custom ERP architecture, workflow and approval systems, and legacy ERP modernization engineered around real operations.',
    heroHeadline: 'Engineering reliable software systems for complex business operations.',
    heroSubheadline:
      'We design and build enterprise software platforms, custom ERP cores, operational management systems, and legacy modernizations aligned with real financial and workflow controls.',
    summary:
      'Enterprise software development, custom ERP platforms, workflow and approval systems, and legacy ERP modernization.',
    ctaLabel: 'Discuss an Enterprise Project',
    enquiryCategory: 'Enterprise Software / ERP',
    challenges: [
      'Rigid off-the-shelf software forcing teams into manual workarounds and shadow spreadsheets',
      'Disconnected operations across inventory, procurement, billing, and multi-company reporting',
      'Escalating per-seat SaaS license fees and restrictive vendor lock-in as headcount grows',
      'Aging legacy ERP databases that slow down peak transactions and block modern integrations',
    ],
    capabilities: [
      {
        title: 'Enterprise Software Development',
        description:
          'Domain-driven software systems built around proprietary business rules, strict audit trails, and role-based access control.',
      },
      {
        title: 'Custom ERP Development & Customization',
        description:
          'Purpose-built ERP modules or structured ERP extensions covering sales, procurement, multi-warehouse inventory, and billing.',
      },
      {
        title: 'Workflow & Multi-Tier Approval Systems',
        description:
          'Configurable authorization rules for capital expenditure, purchase orders, discounting, and compliance sign-offs.',
      },
      {
        title: 'Legacy ERP Modernization',
        description:
          'Incremental strangler-pattern modernization, headless API gateways, and modern operational web portals over legacy data stores.',
      },
    ],
    deliverables: [
      'Domain Architecture Blueprint & Relational Data Model',
      'Production-hardened web platform & modular backend services',
      'Role-based security matrix & transaction audit logging',
      'Containerized staging/production deployment & full source-code handover',
    ],
    techStack: ['Python', 'FastAPI / Django', 'PostgreSQL', 'React / TypeScript', 'Odoo', 'Docker'],
    faqs: [
      {
        question: 'When should we choose custom ERP development over configuring an existing ERP?',
        answer:
          'When proprietary operational rules, complex routing, or high per-seat licensing make standard platforms restrictive. We assess your workflows first and recommend either custom engineering, Odoo customization, or a hybrid approach.',
      },
      {
        question: 'Can you modernize our legacy ERP without disrupting daily operations?',
        answer:
          'Yes. We regularly introduce API layers, modern customer/operations portals, and decoupled background services incrementally so teams transition safely without risky big-bang cutovers.',
      },
      {
        question: 'How is source-code and IP ownership handled?',
        answer:
          'All intellectual property and source-code ownership terms are agreed explicitly in the Statement of Work, with code committed directly to your version-controlled repositories.',
      },
    ],
    relatedSlugs: ['custom-erp-development', 'application-modernization', 'system-integration'],
  },
  // Related: Custom ERP Development
  {
    slug: 'custom-erp-development',
    path: '/services/custom-erp-development',
    legacyAlias: '/custom-erp-development',
    isPrimaryCategory: false,
    parentSlug: 'enterprise-software-development',
    categoryLabel: 'Enterprise Software & ERP',
    title: 'Custom ERP Development',
    shortTitle: 'Custom ERP Development',
    seoTitle: 'Custom ERP Development & Architecture | Karnexus',
    seoDescription:
      'Bespoke end-to-end custom ERP development: inventory, sales order pipelines, procurement, billing, and executive reporting with full code ownership.',
    heroHeadline: 'Bespoke ERP systems engineered around your exact operational workflows.',
    heroSubheadline:
      'Replace fragmented spreadsheets and rigid commercial software with a modular custom ERP tailored to your inventory, procurement, billing, and reporting requirements.',
    summary:
      'End-to-end custom ERP architecture, modular business cores, customer portals, and executive BI dashboards.',
    ctaLabel: 'Discuss an Enterprise Project',
    enquiryCategory: 'Enterprise Software / ERP',
    challenges: [
      'Paying recurring per-seat fees for features your team never uses while missing core workflows',
      'Copy-pasting between accounting tools, warehouse trackers, and sales sheets',
      'Waiting days for manual spreadsheet rollups instead of real-time margin and stock visibility',
    ],
    capabilities: [
      {
        title: 'Domain Modeling & Relational Architecture',
        description: 'Normalized PostgreSQL schemas, strict referential integrity, and indexed reporting views.',
      },
      {
        title: 'Order-to-Cash & Procure-to-Pay Cores',
        description: 'End-to-end quotations, approvals, multi-warehouse fulfillment, invoicing, and ledger integration.',
      },
      {
        title: 'Executive Dashboards & BI Connectivity',
        description: 'Live operational KPIs and read-replica pipelines for Power BI or Metabase without slowing live transactions.',
      },
      {
        title: 'Cloud Infrastructure & Zero Lock-In',
        description: 'Dockerized multi-environment hosting on AWS, GCP, Azure, or private VPS with full repository handover.',
      },
    ],
    deliverables: [
      'Entity Relationship Diagrams & State Machine Specifications',
      'Modular Web ERP Application & Role Permissions',
      'Automated PDF Document Engine (Invoices, Packing Slips, POs)',
      'Docker Infrastructure, Backup Policy & Runbooks',
    ],
    techStack: ['PostgreSQL', 'Python FastAPI / Django', 'React / TypeScript', 'Redis', 'Docker'],
    faqs: [
      {
        question: 'How long does an initial custom ERP phase take?',
        answer:
          'We deliver in structured milestones—typically launching the core domain module (such as Inventory + Order Management) first before expanding into secondary workflows so your team gains value early.',
      },
      {
        question: 'Can a custom ERP integrate with existing accounting or e-commerce tools?',
        answer:
          'Yes. Every custom ERP we build exposes clean REST APIs and webhook pipelines to stay synchronized with accounting software, storefronts, CRMs, and logistics providers.',
      },
    ],
    relatedSlugs: ['enterprise-software-development', 'system-integration', 'odoo-development'],
  },

  // 2. Custom Software Development
  {
    slug: 'custom-software-development',
    path: '/services/custom-software-development',
    number: '02',
    isPrimaryCategory: true,
    categoryLabel: 'Custom Software Development',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    seoTitle: 'Custom Software & Business Application Development | Karnexus',
    seoDescription:
      'Custom software applications, business portals, internal management systems, SaaS products, MVPs, and operational dashboards built for maintainability.',
    heroHeadline: 'Build software around the way your business actually works.',
    heroSubheadline:
      'We engineer custom business applications, dealer and customer portals, internal management systems, operational dashboards, and production-ready SaaS platforms.',
    summary:
      'Custom business applications, operational portals, internal management systems, SaaS products, and executive dashboards.',
    ctaLabel: 'Get a Project Estimate',
    enquiryCategory: 'Custom Software',
    challenges: [
      'Outgrowing low-code tools and spreadsheets as team headcount and data volume increase',
      'Customers and partners lacking self-service access to orders, invoices, or project status',
      'Fragmented internal tools that require duplicate logins and manual status reconciliation',
    ],
    capabilities: [
      {
        title: 'Custom Business Applications',
        description: 'Full-stack web applications tailored to specialized operational, field-service, or commercial workflows.',
      },
      {
        title: 'Customer, Vendor & Dealer Portals',
        description: 'Self-service portals for order placement, statements, ticketing, and live status visibility synced with your backend.',
      },
      {
        title: 'Operational Dashboards & Reporting Tools',
        description: 'Role-specific analytical workspaces that consolidate live data from ERP, CRM, and databases.',
      },
      {
        title: 'SaaS & MVP Product Engineering',
        description: 'Multi-tenant architecture, clean API boundaries, and iterative product delivery built to evolve beyond launch.',
      },
    ],
    deliverables: [
      'Technical Specification & UX Workflow Wireframes',
      'Full-stack TypeScript/React Frontend & Python Backend',
      'Automated Test Coverage & API Documentation',
      'Production Deployment & Engineering Handover',
    ],
    techStack: ['React', 'TypeScript', 'Python', 'FastAPI / Django', 'PostgreSQL', 'Tailwind CSS'],
    faqs: [
      {
        question: 'Can you take over or extend an existing custom application?',
        answer:
          'Yes. We begin with a focused codebase and database audit to document technical debt, stabilize critical paths, and establish a safe roadmap for new features.',
      },
      {
        question: 'How do you keep custom software maintainable for our internal team later?',
        answer:
          'We enforce strict type annotations, modular service boundaries, clear Git commit history, environment parity via Docker, and practical architectural documentation.',
      },
    ],
    relatedSlugs: ['web-application-development', 'saas-development', 'backend-api-development'],
  },
  // Related: Web Application Development
  {
    slug: 'web-application-development',
    path: '/services/web-application-development',
    isPrimaryCategory: false,
    parentSlug: 'custom-software-development',
    categoryLabel: 'Custom Software Development',
    title: 'Web Application Development',
    shortTitle: 'Web Applications',
    seoTitle: 'Web Application Development | Karnexus',
    seoDescription:
      'Production-grade web applications, B2B self-service portals, and operational dashboards engineered with React, TypeScript, and Python backends.',
    heroHeadline: 'Fast, reliable web applications built for daily operational speed.',
    heroSubheadline:
      'From B2B ordering portals to complex multi-role operational workspaces, we design and build responsive web applications engineered for clarity and reliability.',
    summary: 'Responsive B2B portals, internal operational apps, and high-clarity web platforms.',
    ctaLabel: 'Get a Project Estimate',
    enquiryCategory: 'Web Application / SaaS',
    challenges: [
      'Slow, cluttered interfaces causing data-entry mistakes and staff frustration',
      'Legacy desktop tools that cannot be accessed securely by distributed or mobile teams',
      'Frontends tightly coupled to brittle backend queries that break under load',
    ],
    capabilities: [
      {
        title: 'Modern React & TypeScript Frontends',
        description: 'Component-driven interfaces with predictable state, keyboard accessibility, and fast loading.',
      },
      {
        title: 'B2B Customer & Partner Portals',
        description: 'Secure authentication, document downloads, live order tracking, and role-scoped visibility.',
      },
      {
        title: 'API-First Backend Integration',
        description: 'Clean separation between presentation and business logic via documented REST APIs.',
      },
      {
        title: 'Edge & Cloud Hosting Architecture',
        description: 'Deployed cleanly on Cloudflare Workers/Pages or containerized cloud infrastructure.',
      },
    ],
    deliverables: [
      'Responsive Web Application (Desktop & Mobile)',
      'OpenAPI-documented Backend Endpoints',
      'Role-Based Access Control & Session Security',
      'CI/CD Deployment Pipeline',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI / Django', 'PostgreSQL', 'Cloudflare'],
    faqs: [
      {
        question: 'Can our web application connect directly to Odoo or our existing database?',
        answer:
          'Yes. We routinely build fast React portals backed by Python API layers that read and write cleanly to Odoo or existing SQL databases without exposing core systems directly.',
      },
    ],
    relatedSlugs: ['custom-software-development', 'saas-development', 'backend-api-development'],
  },
  // Related: SaaS Development
  {
    slug: 'saas-development',
    path: '/services/saas-development',
    isPrimaryCategory: false,
    parentSlug: 'custom-software-development',
    categoryLabel: 'Custom Software Development',
    title: 'SaaS & Product Development',
    shortTitle: 'SaaS Development',
    seoTitle: 'SaaS & MVP Product Engineering | Karnexus',
    seoDescription:
      'Turn SaaS and digital product ideas into reliable, production-ready multi-tenant software with clean backend architecture and APIs.',
    heroHeadline: 'Turn product ideas into reliable, production-ready software.',
    heroSubheadline:
      'We partner with founders and product teams to architect and engineer MVPs, multi-tenant SaaS backends, billing-ready workflows, and scalable API platforms.',
    summary: 'Multi-tenant SaaS platforms, focused MVPs, API products, and scalable backend engineering.',
    ctaLabel: 'Discuss Your Product',
    enquiryCategory: 'Web Application / SaaS',
    challenges: [
      'Prototype codebases that collapse as soon as real multi-tenant customers onboard',
      'Unclear scoping that burns runway on secondary features before core value ships',
      'Lack of reliable backend engineering to turn product requirements into durable architecture',
    ],
    capabilities: [
      {
        title: 'MVP Architecture & Rapid Scoping',
        description: 'Prioritize the core technical workflow first so you validate with real users on a clean foundation.',
      },
      {
        title: 'Multi-Tenant Data Isolation & RBAC',
        description: 'Tenant-safe schemas, workspace permissions, and auditability engineered from day one.',
      },
      {
        title: 'Third-Party Integrations & Webhooks',
        description: 'Connect payments, CRM, email, and customer data pipelines reliably.',
      },
      {
        title: 'Iterative Post-Launch Engineering',
        description: 'Structured release cycles, automated testing, and performance profiling as usage scales.',
      },
    ],
    deliverables: [
      'Product Architecture & Milestone Plan',
      'Multi-Tenant Web Application & API Service',
      'Staging & Production Environments',
      'Clean Git Repository & Developer Documentation',
    ],
    techStack: ['React / TypeScript', 'Python FastAPI', 'Django', 'PostgreSQL', 'Redis', 'Docker'],
    faqs: [
      {
        question: 'Do you help refine technical scope before writing code?',
        answer:
          'Yes. Every product engagement starts with discovery and architecture mapping so trade-offs, data models, and milestone priorities are clear upfront.',
      },
    ],
    relatedSlugs: ['custom-software-development', 'backend-api-development', 'cloud-devops'],
  },

  // 3. Backend & API Engineering
  {
    slug: 'backend-api-development',
    path: '/services/backend-api-development',
    number: '03',
    isPrimaryCategory: true,
    categoryLabel: 'Backend & API Engineering',
    title: 'Backend & API Engineering',
    shortTitle: 'Backend & APIs',
    seoTitle: 'Backend & API Engineering (Python, FastAPI, Django) | Karnexus',
    seoDescription:
      'Production-grade Python, Django, and FastAPI backend development, REST APIs, microservices, and asynchronous background job processing.',
    heroHeadline: 'High-integrity backends, APIs, and asynchronous data services.',
    heroSubheadline:
      'We engineer clean, testable Python, FastAPI, and Django backend platforms, resilient REST APIs, microservices, and background processing queues built for concurrency and reliability.',
    summary:
      'Python, Django, and FastAPI development, REST APIs, microservices, and asynchronous background job architectures.',
    ctaLabel: 'Discuss Technical Requirements',
    enquiryCategory: 'Backend / API Development',
    challenges: [
      'Fragile APIs lacking strict schema validation, clear error handling, or OpenAPI contracts',
      'Slow database queries and synchronous bottlenecks blocking user requests during peak traffic',
      'Undocumented legacy backend services that are risky to modify or upgrade',
    ],
    capabilities: [
      {
        title: 'Python, FastAPI & Django Systems',
        description: 'Domain-separated Python services built with Pydantic validation, type annotations, and clean ORM/SQL patterns.',
      },
      {
        title: 'REST API Design & Microservices',
        description: 'Versioned, OpenAPI-documented endpoints with authentication, rate limiting, and predictable payloads.',
      },
      {
        title: 'Asynchronous Queues & Background Workers',
        description: 'Celery, Redis, and scheduled worker pipelines for heavy batch processing, webhooks, and notifications.',
      },
      {
        title: 'Database Optimization & Refactoring',
        description: 'PostgreSQL query profiling, indexing strategy, connection pooling, and Python runtime modernization.',
      },
    ],
    deliverables: [
      'Modular, Type-Annotated Backend Repository',
      'Interactive OpenAPI / Swagger Specification',
      'Automated Pytest Suite & CI Workflow',
      'Database Migration Scripts & Performance Notes',
    ],
    techStack: ['Python 3.11+', 'FastAPI', 'Django / DRF', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
    faqs: [
      {
        question: 'When do you recommend FastAPI versus Django?',
        answer:
          'We choose FastAPI for high-concurrency APIs, integration gateways, and asynchronous microservices, and Django when built-in admin interfaces, mature ORM workflows, and rapid internal tooling accelerate delivery.',
      },
      {
        question: 'Can you integrate with our existing engineering team?',
        answer:
          'Yes. We work cleanly inside your Git workflow, pull-request reviews, issue trackers, and CI pipelines.',
      },
    ],
    relatedSlugs: ['python-development', 'django-development', 'fastapi-development', 'api-integration'],
  },
  // Related: Python Development
  {
    slug: 'python-development',
    path: '/services/python-development',
    legacyAlias: '/python-development',
    isPrimaryCategory: false,
    parentSlug: 'backend-api-development',
    categoryLabel: 'Backend & API Engineering',
    title: 'Python Development',
    shortTitle: 'Python Development',
    seoTitle: 'Python Backend, API & Automation Development | Karnexus',
    seoDescription:
      'Enterprise Python engineering: FastAPI and Django backends, REST API integrations, data synchronization pipelines, automation workers, and legacy refactoring.',
    heroHeadline: 'Dependable Python engineering for backends, APIs, and business automation.',
    heroSubheadline:
      'Clean-architecture Python systems spanning FastAPI microservices, Django platforms, ETL pipelines, Odoo integrations, and legacy codebase optimization.',
    summary: 'FastAPI and Django backends, integration middleware, scheduled automation, and codebase modernization.',
    ctaLabel: 'Discuss Technical Requirements',
    enquiryCategory: 'Backend / API Development',
    challenges: [
      'Ad-hoc Python scripts growing into business-critical systems without error recovery or tests',
      'Legacy Python 3.7/3.8 dependencies blocking security patches and server upgrades',
      'Slow data pipelines stalling daily reporting and cross-system syncs',
    ],
    capabilities: [
      { title: 'Backend Services & APIs', description: 'Production FastAPI and Django applications with strict typing and clean layers.' },
      { title: 'Middleware & ERP Connectors', description: 'Resilient synchronization services bridging Odoo, CRMs, e-commerce, and SQL warehouses.' },
      { title: 'Automation & Data Processing', description: 'Scheduled batch jobs, reconciliation workers, and structured file parsing.' },
      { title: 'Codebase Audits & Optimization', description: 'Profiling CPU/memory bottlenecks, query tuning, and dependency modernization.' },
    ],
    deliverables: [
      'Clean, Version-Controlled Python Codebase',
      'Automated Unit & Integration Tests (pytest)',
      'Containerized Runtime Configuration',
      'Operational Runbook & API Docs',
    ],
    techStack: ['Python 3.11+', 'FastAPI', 'Django', 'Pydantic', 'SQLAlchemy', 'PostgreSQL', 'Celery'],
    faqs: [
      {
        question: 'Do you optimize existing slow Python or PostgreSQL backends?',
        answer:
          'Yes. We run query execution plans (EXPLAIN ANALYZE), Python profiling, and indexing reviews to resolve root-cause bottlenecks systematically.',
      },
    ],
    relatedSlugs: ['backend-api-development', 'django-development', 'fastapi-development'],
  },
  // Related: Django Development
  {
    slug: 'django-development',
    path: '/services/django-development',
    isPrimaryCategory: false,
    parentSlug: 'backend-api-development',
    categoryLabel: 'Backend & API Engineering',
    title: 'Django Development',
    shortTitle: 'Django Development',
    seoTitle: 'Django & Django REST Framework Development | Karnexus',
    seoDescription:
      'Structured Django and Django REST Framework development for business applications, administrative portals, and enterprise APIs.',
    heroHeadline: 'Structured Django systems built for complex business data models.',
    heroSubheadline:
      'Leverage Django and Django REST Framework for secure multi-role web applications, internal operations portals, and maintainable relational backends.',
    summary: 'Django web platforms, DRF APIs, custom admin operations, and legacy Django upgrades.',
    ctaLabel: 'Discuss Technical Requirements',
    enquiryCategory: 'Backend / API Development',
    challenges: [
      'Unoptimized ORM queries (N+1 issues) degrading response times as tables grow',
      'Outdated Django versions needing safe, test-backed upgrades',
      'Business logic scattered across views instead of clean service modules',
    ],
    capabilities: [
      { title: 'Django & DRF API Engineering', description: 'Clean serializers, viewsets, permissions, and OpenAPI schema generation.' },
      { title: 'Operational Admin & Internal Tools', description: 'Tailored back-office workflows with granular staff permissions and audit logs.' },
      { title: 'Async Task Integration', description: 'Celery + Redis pipelines for exports, webhooks, and scheduled jobs.' },
      { title: 'Django Version Upgrades', description: 'Incremental, regression-tested upgrades to current LTS releases.' },
    ],
    deliverables: [
      'Modular Django Application & Migrations',
      'DRF API Contract & Auth Architecture',
      'Pytest / Django Test Suite',
      'Dockerized Production Configuration',
    ],
    techStack: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Celery', 'Redis'],
    faqs: [
      {
        question: 'Can you pair a Django backend with a modern React frontend?',
        answer:
          'Yes. Using Django REST Framework with React/TypeScript gives you Django’s mature ORM and security ecosystem alongside a fast, modern user interface.',
      },
    ],
    relatedSlugs: ['backend-api-development', 'fastapi-development', 'python-development'],
  },
  // Related: FastAPI Development
  {
    slug: 'fastapi-development',
    path: '/services/fastapi-development',
    isPrimaryCategory: false,
    parentSlug: 'backend-api-development',
    categoryLabel: 'Backend & API Engineering',
    title: 'FastAPI Development',
    shortTitle: 'FastAPI Development',
    seoTitle: 'FastAPI Microservices & Async API Development | Karnexus',
    seoDescription:
      'High-throughput asynchronous FastAPI services, webhook gateways, Pydantic-validated REST APIs, and ERP integration middleware.',
    heroHeadline: 'Type-safe, high-throughput FastAPI services and integration gateways.',
    heroSubheadline:
      'Build fast, strictly validated asynchronous Python APIs, webhook receivers, and ERP middleware backed by Pydantic v2 and automatic OpenAPI documentation.',
    summary: 'Asynchronous microservices, webhook listeners, API gateways, and integration backends.',
    ctaLabel: 'Discuss Technical Requirements',
    enquiryCategory: 'Backend / API Development',
    challenges: [
      'Webhook bursts timing out slow synchronous endpoints and dropping partner events',
      'Inconsistent payload validation allowing malformed external data into core databases',
      'Need for lightweight API gateways sitting cleanly in front of Odoo or legacy ERPs',
    ],
    capabilities: [
      { title: 'Async REST & Webhook Gateways', description: 'Non-blocking FastAPI services with signature verification and idempotent handling.' },
      { title: 'Strict Pydantic Schema Validation', description: 'Clear request/response contracts with self-updating OpenAPI docs.' },
      { title: 'ERP & Database Middleware', description: 'Decoupled integration layers isolating ERP instances from external API traffic.' },
      { title: 'Containerized Cloud Deployment', description: 'Uvicorn/Gunicorn Docker images with health checks and structured logging.' },
    ],
    deliverables: [
      'FastAPI Service Repository with Type Checking',
      'OpenAPI / Swagger Interactive Docs',
      'Webhook Security & Retry Queue Logic',
      'Docker Compose / Cloud Deployment Config',
    ],
    techStack: ['Python', 'FastAPI', 'Pydantic v2', 'SQLAlchemy', 'httpx', 'Redis', 'Docker'],
    faqs: [
      {
        question: 'Why use a FastAPI gateway alongside Odoo or a legacy ERP?',
        answer:
          'A dedicated FastAPI gateway absorbs external API rate limits, verifies webhook signatures, validates schemas, and queues retries cleanly without bogging down ERP worker threads.',
      },
    ],
    relatedSlugs: ['backend-api-development', 'api-integration', 'system-integration'],
  },

  // 4. System Integration
  {
    slug: 'system-integration',
    path: '/services/system-integration',
    number: '04',
    isPrimaryCategory: true,
    categoryLabel: 'System Integration',
    title: 'System Integration',
    shortTitle: 'System Integration',
    seoTitle: 'Enterprise System & ERP Integration Services | Karnexus',
    seoDescription:
      'Connect ERP, CRM, payment gateways, e-commerce platforms, logistics providers, and third-party APIs with reliable synchronization and error visibility.',
    heroHeadline: 'Connect your business systems and automate the flow of information.',
    heroSubheadline:
      'We engineer reliable, observable integrations linking ERP platforms with CRMs, payment gateways, e-commerce storefronts, logistics carriers, and analytical tools.',
    summary:
      'ERP, CRM, payment, e-commerce, logistics, and third-party API integrations with webhooks, retry queues, and audit logs.',
    ctaLabel: 'Request an Integration Assessment',
    enquiryCategory: 'System Integration',
    challenges: [
      'Manual CSV exports and double data entry between sales CRMs, storefronts, and ERP accounting',
      'Silent integration failures causing oversold inventory, missed invoices, or duplicate customers',
      'Point-to-point scripts with no retry logic, rate-limit protection, or audit trail',
    ],
    capabilities: [
      {
        title: 'CRM ↔ ERP Synchronization',
        description: 'Align leads, contacts, accounts, deals, and quotations across LeadSquared, Kylas, Freshsales, and Odoo.',
      },
      {
        title: 'E-Commerce & Payment Reconciliation',
        description: 'Sync Shopify/WooCommerce orders, live stock levels, and payment gateway settlement webhooks.',
      },
      {
        title: 'Logistics & Fulfillment Connectors',
        description: 'Automate AWB generation, courier labels, tracking milestones, and proof-of-delivery updates.',
      },
      {
        title: 'Observable Sync Architecture',
        description: 'Idempotent matching, dead-letter failure queues, exponential backoff, and operational status logs.',
      },
    ],
    deliverables: [
      'System Integration Architecture & Field Mapping Specification',
      'Production Connector / Middleware Service',
      'Webhook Security Verification & Failure Alerting',
      'Sync Diagnostics Console & Operations Guide',
    ],
    techStack: ['REST APIs', 'Webhooks', 'XML-RPC / JSON-RPC', 'FastAPI', 'Odoo', 'Redis / Queues'],
    faqs: [
      {
        question: 'How do you prevent duplicate records during bidirectional syncs?',
        answer:
          'We design explicit external-ID mapping tables, deterministic matching keys (email, SKU, order reference), and idempotent sync checkpoints so retries never create duplicate entries.',
      },
      {
        question: 'Do you build both custom integrations and reusable Odoo connectors?',
        answer:
          'Yes. Karnexus Engineering builds bespoke integrations for complex enterprise landscapes, while Karnexus Products is developing standardized commercial Odoo connectors.',
      },
    ],
    relatedSlugs: ['api-integration', 'odoo-development', 'business-process-automation'],
  },
  // Related: API Integration
  {
    slug: 'api-integration',
    path: '/services/api-integration',
    isPrimaryCategory: false,
    parentSlug: 'system-integration',
    categoryLabel: 'System Integration',
    title: 'API Integration',
    shortTitle: 'API Integration',
    seoTitle: 'Third-Party API & Webhook Integration Engineering | Karnexus',
    seoDescription:
      'Resilient REST API integrations, cryptographic webhook handlers, rate-limit management, and automated synchronization services.',
    heroHeadline: 'Resilient API & webhook pipelines built to handle real-world failures.',
    heroSubheadline:
      'External APIs throttle, time out, and change payloads. We engineer hardened API consumers, webhook receivers, and transformation layers that keep operational data accurate.',
    summary: 'Hardened REST integrations, signed webhook listeners, rate-limit safeguards, and sync logs.',
    ctaLabel: 'Request an Integration Assessment',
    enquiryCategory: 'System Integration',
    challenges: [
      'Rate-limit errors and transient timeouts causing lost orders or half-synced records',
      'Unverified webhook endpoints exposing internal workflows to spoofed requests',
      'No visibility into which records failed to sync or why',
    ],
    capabilities: [
      { title: 'Signed Webhook Receivers', description: 'HMAC signature verification, fast acknowledgement, and asynchronous queue ingestion.' },
      { title: 'Rate-Limit & Retry Safeguards', description: 'Throttled batching, exponential backoff, and dead-letter replay workflows.' },
      { title: 'Data Mapping & Transformation', description: 'Schema validation and clean field normalization between disparate SaaS APIs.' },
      { title: 'Monitoring & Exception Alerts', description: 'Structured logs and actionable alerts whenever an upstream API requires attention.' },
    ],
    deliverables: [
      'API Contract & Mapping Documentation',
      'Hardened Integration Service & Retry Pipeline',
      'Automated Integration Test Suite',
      'Operational Troubleshooting Runbook',
    ],
    techStack: ['REST / JSON', 'Webhooks (HMAC)', 'Python / FastAPI', 'OAuth2 / JWT', 'PostgreSQL'],
    faqs: [
      {
        question: 'Can you connect APIs that have poor documentation or legacy SOAP/XML formats?',
        answer:
          'Yes. We regularly inspect undocumented payloads, wrap legacy XML/SOAP or database interfaces in clean REST adapters, and test edge cases in staging before production rollout.',
      },
    ],
    relatedSlugs: ['system-integration', 'fastapi-development', 'backend-api-development'],
  },

  // 5. Cloud & DevOps
  {
    slug: 'cloud-devops',
    path: '/services/cloud-devops',
    number: '05',
    isPrimaryCategory: true,
    categoryLabel: 'Cloud & DevOps',
    title: 'Cloud & DevOps',
    shortTitle: 'Cloud & DevOps',
    seoTitle: 'Cloud Deployment, Docker Infrastructure & DevOps Services | Karnexus',
    seoDescription:
      'Cloud application deployment, Docker infrastructure, CI/CD pipelines, monitoring, backup automation, and application modernization.',
    heroHeadline: 'Predictable infrastructure, containerized deployments, and operational resilience.',
    heroSubheadline:
      'We set up reproducible Docker environments, automated CI/CD pipelines, encrypted backup routines, and edge/cloud deployments so business applications run reliably.',
    summary:
      'Cloud application deployment, Docker infrastructure, CI/CD pipelines, monitoring, backup automation, and modernization.',
    ctaLabel: 'Discuss Technical Requirements',
    enquiryCategory: 'Cloud / DevOps',
    challenges: [
      'Manual server deployments causing configuration drift and unplanned production downtime',
      'Unverified backups or missing staging environments making every code release risky',
      'Under-tuned PostgreSQL and ERP worker processes struggling during peak business hours',
    ],
    capabilities: [
      {
        title: 'Docker & Multi-Environment Infrastructure',
        description: 'Reproducible Development, Staging, and Production stacks using Docker Compose and isolated networks.',
      },
      {
        title: 'CI/CD & Deployment Automation',
        description: 'Automated test runs, clean build pipelines, and controlled rollout/rollback procedures.',
      },
      {
        title: 'Backup, Monitoring & Security Hardening',
        description: 'Automated encrypted offsite snapshots, NGINX TLS termination, log visibility, and resource tuning.',
      },
      {
        title: 'Cloud & Edge Hosting Architecture',
        description: 'AWS, DigitalOcean, Hetzner, private Linux VPS, and Cloudflare Workers/Pages deployment workflows.',
      },
    ],
    deliverables: [
      'Reproducible Docker & Reverse Proxy Configurations',
      'Automated CI/CD Build & Release Workflow',
      'Tested Offsite Backup & Restore Procedure',
      'Server Tuning & Operations Documentation',
    ],
    techStack: ['Docker', 'Docker Compose', 'NGINX', 'Linux (Ubuntu/Debian)', 'GitHub Actions', 'Cloudflare', 'PostgreSQL'],
    faqs: [
      {
        question: 'Do you set up self-hosted Docker environments for Odoo and Python backends?',
        answer:
          'Yes. We design clean, portable Docker stacks for Odoo Community/Enterprise and Python services with staging parity, automated offsite backups, and PostgreSQL tuning.',
      },
    ],
    relatedSlugs: ['application-modernization', 'odoo-development', 'backend-api-development'],
  },
  // Related: Application Modernization
  {
    slug: 'application-modernization',
    path: '/services/application-modernization',
    isPrimaryCategory: false,
    parentSlug: 'cloud-devops',
    categoryLabel: 'Cloud & DevOps',
    title: 'Application Modernization',
    shortTitle: 'Application Modernization',
    seoTitle: 'Legacy Software & Application Modernization | Karnexus',
    seoDescription:
      'Modernize aging business software, legacy ERP systems, and unmaintained Python/web applications through structured refactoring and incremental migration.',
    heroHeadline: 'Modernize critical business systems without halting operations.',
    heroSubheadline:
      'Upgrade outdated runtimes, decouple brittle monoliths, introduce modern web portals, and eliminate operational bottlenecks through phased engineering.',
    summary: 'Phased refactoring, runtime upgrades, API wrapping, and database modernization.',
    ctaLabel: 'Discuss an Enterprise Project',
    enquiryCategory: 'Enterprise Software / ERP',
    challenges: [
      'Critical business software running on unsupported runtimes or unpatched servers',
      'Fear of touching legacy code because original developers left no tests or documentation',
      'Slow batch jobs and rigid screens slowing down modern teams',
    ],
    capabilities: [
      { title: 'Architecture & Codebase Audit', description: 'Map dependencies, database bottlenecks, and risk areas before making changes.' },
      { title: 'Incremental Strangler Architecture', description: 'Wrap legacy modules with clean APIs and replace high-pain workflows piece by piece.' },
      { title: 'Database & Performance Tuning', description: 'Query indexing, archival strategies, and read-replica separation.' },
      { title: 'Containerization & Runtime Upgrades', description: 'Move fragile manual server setups into versioned Docker deployments.' },
    ],
    deliverables: [
      'Technical Audit & Modernization Roadmap',
      'Refactored Modules with Regression Tests',
      'Containerized Staging & Production Parity',
      'Updated System Documentation',
    ],
    techStack: ['Python', 'FastAPI / Django', 'PostgreSQL', 'React', 'Docker', 'Odoo'],
    faqs: [
      {
        question: 'Do we have to rewrite everything from scratch to modernize?',
        answer:
          'Rarely. Full rewrites carry high operational risk. We typically prioritize the highest-friction bottlenecks first—modernizing interfaces, APIs, and infrastructure incrementally.',
      },
    ],
    relatedSlugs: ['enterprise-software-development', 'cloud-devops', 'backend-api-development'],
  },

  // 6. Business Automation
  {
    slug: 'business-process-automation',
    path: '/services/business-process-automation',
    number: '06',
    isPrimaryCategory: true,
    categoryLabel: 'Business Automation',
    title: 'Business Automation',
    shortTitle: 'Business Automation',
    seoTitle: 'Business Process & Workflow Automation Engineering | Karnexus',
    seoDescription:
      'Workflow automation, data synchronization, automated reporting, document processing, and multi-tier approval systems engineered for operational accuracy.',
    heroHeadline: 'Eliminate repetitive manual work with dependable operational automation.',
    heroSubheadline:
      'We automate multi-step business workflows, cross-system data synchronization, scheduled reporting, document generation, and approval routing with full audit visibility.',
    summary:
      'Workflow automation, data synchronization, reporting automation, document processing, and multi-tier approvals.',
    ctaLabel: 'Get a Project Estimate',
    enquiryCategory: 'Business Automation',
    challenges: [
      'Operations and finance teams spending hours daily reconciling spreadsheets and status emails',
      'Approval delays holding up purchase orders, customer quotes, and vendor payouts',
      'Human copy-paste errors introducing invoicing discrepancies and fulfillment mistakes',
    ],
    capabilities: [
      {
        title: 'Workflow & Approval Automation',
        description: 'Rule-based approval thresholds, automated escalations, and auditable sign-offs across teams.',
      },
      {
        title: 'Scheduled Data Synchronization',
        description: 'Automated reconciliation jobs syncing transactions across ERP, banking feeds, and partner portals.',
      },
      {
        title: 'Reporting & Document Automation',
        description: 'Scheduled executive summaries, custom PDF manifests, invoices, and structured spreadsheet parsing.',
      },
      {
        title: 'Exception Alerting & Audit Trails',
        description: 'Every automated run is logged with clear alerts whenever human intervention is genuinely needed.',
      },
    ],
    deliverables: [
      'Process Flow & Automation Specification',
      'Reliable Background Worker / ERP Automation Engine',
      'Audit Logs & Failure Notification Alerts',
      'Operations Runbook & Schedule Controls',
    ],
    techStack: ['Python', 'Celery / Cron', 'Odoo Server Actions', 'PostgreSQL', 'REST APIs', 'QWeb / PDF'],
    faqs: [
      {
        question: 'How is custom engineering automation different from simple no-code zaps?',
        answer:
          'Custom Python and ERP automations handle complex business rules, high transaction volumes, strict database transactions, and clean error recovery without recurring per-task SaaS fees or brittle workflow chains.',
      },
    ],
    relatedSlugs: ['system-integration', 'backend-api-development', 'enterprise-software-development'],
  },

  // 7. Odoo Development
  {
    slug: 'odoo-development',
    path: '/services/odoo-development',
    legacyAlias: '/odoo-services',
    number: '07',
    isPrimaryCategory: true,
    categoryLabel: 'Odoo Development',
    title: 'Odoo Development',
    shortTitle: 'Odoo Development',
    seoTitle: 'Odoo Development, Implementation, Migration & Integration | Karnexus',
    seoDescription:
      'End-to-end Odoo engineering: implementation, upgrade-safe customization, custom modules, version migration, API integration, and commercial connectors.',
    heroHeadline: 'Extend Odoo with custom engineering and reliable integrations.',
    heroSubheadline:
      'From structured implementations and upgrade-safe custom modules to version migrations, API connectors, and Docker hosting across Odoo Community and Enterprise.',
    summary:
      'Odoo implementation, customization, custom module development, version migration, API integrations, and commercial connectors.',
    ctaLabel: 'Discuss an Odoo Project',
    enquiryCategory: 'Odoo Development',
    challenges: [
      'Core code hacks or poorly written marketplace modules breaking every Odoo upgrade',
      'Disconnected external CRMs, e-commerce shops, payment gateways, and shipping carriers',
      'Unstructured implementations that leave teams fighting default screens instead of shipping orders',
    ],
    capabilities: [
      {
        title: 'Odoo Implementation & Workflow Mapping',
        description: 'Structured rollouts across Sales, Purchase, Inventory, Manufacturing, and Accounting mapped to real processes.',
      },
      {
        title: 'Upgrade-Safe Customization & Custom Modules',
        description: 'Clean Python/XML/OWL inheritance modules with zero core modifications and full version control.',
      },
      {
        title: 'Version Migration & Codebase Refactoring',
        description: 'Staged dry-run migrations and custom module upgrades across Odoo 15, 16, 17, and 18.',
      },
      {
        title: 'Odoo API & Commercial Connectors',
        description: 'Bespoke API integrations plus Karnexus commercial connector architecture for CRMs, payments, and logistics.',
      },
    ],
    deliverables: [
      'Configured & Documented Odoo Environment',
      'Clean, Self-Contained Custom Addon Repository',
      'Validated Data Import & Staging Dry-Run Reports',
      'Docker Deployment & Ongoing Support Readiness',
    ],
    techStack: ['Odoo 15–18', 'Python', 'OWL', 'QWeb / XML', 'PostgreSQL', 'Docker', 'Odoo.sh'],
    faqs: [
      {
        question: 'Do you support both Odoo Community and Odoo Enterprise?',
        answer:
          'Yes. We engineer solutions for both Community and Enterprise editions on Odoo.sh, Dockerized Cloud VPS, and on-premise servers.',
      },
      {
        question: 'How do you keep custom Odoo modules upgrade-safe?',
        answer:
          'We strictly use Odoo inheritance patterns, avoid editing core source files, isolate external API dependencies, and document model/view changes cleanly in Git.',
      },
    ],
    relatedSlugs: ['system-integration', 'custom-erp-development', 'cloud-devops'],
  },

  // =========================================================================
  // ENGINEERING PARTNERSHIPS — DEDICATED DEVELOPMENT TEAM
  // =========================================================================
  {
    slug: 'dedicated-development-team',
    path: '/services/dedicated-development-team',
    isPrimaryCategory: false,
    parentSlug: 'custom-software-development',
    categoryLabel: 'Engineering Partnerships',
    title: 'Dedicated Development Team & Engineering Partnerships',
    shortTitle: 'Dedicated Teams',
    seoTitle: 'Dedicated Software & ERP Development Team | Karnexus',
    seoDescription:
      'Extend your technical capacity with dedicated Python, React, API integration, and Odoo engineers working cleanly inside your Git workflows and sprint cadence.',
    heroHeadline: 'Extend your engineering capacity with dependable software development.',
    heroSubheadline:
      'Partner with Karnexus engineers who embed seamlessly into your product roadmap, agency delivery pipelines, or enterprise IT initiatives—with transparent communication and full IP ownership.',
    summary:
      'Long-term backend, full-stack, API integration, and Odoo engineering capacity for technology companies, SaaS teams, and digital agencies.',
    ctaLabel: 'Discuss a Partnership',
    enquiryCategory: 'Dedicated Development Team',
    challenges: [
      'Product roadmaps and client commitments stalled by slow local hiring cycles for senior backend and ERP engineers',
      'Outsourcing vendors who pass work to rotating junior staff with weak code review and poor documentation',
      'Agencies needing dependable white-label Python, integration, or Odoo specialists without overhead risk',
    ],
    capabilities: [
      {
        title: 'Embedded Backend & Full-Stack Engineers',
        description:
          'Dedicated Python (FastAPI/Django), React/TypeScript, and PostgreSQL engineers shipping directly inside your repositories and issue trackers.',
      },
      {
        title: 'Dedicated ERP & Odoo Engineering Pods',
        description:
          'Specialized Odoo developers and integration architects supporting multi-client agencies, implementations, and ongoing module maintenance.',
      },
      {
        title: 'White-Label & Agency Technical Delivery',
        description:
          'Confidential technical partnership under mutual NDA with structured sprint demos, PR reviews, and predictable weekly progress visibility.',
      },
      {
        title: 'Architecture & Codebase Modernization Support',
        description:
          'Senior guidance on API contracts, Docker CI/CD pipelines, performance bottlenecks, and technical debt reduction.',
      },
    ],
    deliverables: [
      'Direct Slack / Teams / GitHub / GitLab Workflow Integration',
      'Structured Sprint Commitments & Weekly Engineering Demos',
      'Clean Pull Requests, Automated Tests & Technical Documentation',
      '100% Client IP Ownership & Mutual NDA Protection',
    ],
    techStack: ['Python', 'FastAPI', 'Django', 'Odoo 15–18', 'React / TypeScript', 'PostgreSQL', 'Docker', 'Git CI/CD'],
    faqs: [
      {
        question: 'How do dedicated Karnexus engineers collaborate with our internal team?',
        answer:
          'We integrate directly into your existing Git repositories, sprint boards (Jira, Linear, GitHub Projects), and communication channels with overlapping working hours across India, Middle East, Europe, and North America.',
      },
      {
        question: 'Do you support confidential white-label partnerships for technology agencies?',
        answer:
          'Yes. We regularly work under mutual NDA with software consultancies and digital agencies, delivering clean, well-documented codebases while respecting all client confidentiality boundaries.',
      },
      {
        question: 'What engagement durations and structures are available?',
        answer:
          'We offer both focused milestone sprints and ongoing monthly dedicated engineering engagements tailored to your roadmap velocity and technical stack.',
      },
    ],
    relatedSlugs: ['backend-api-development', 'custom-software-development', 'odoo-development'],
  },
];

export const PRIMARY_SERVICES = KARNEXUS_SERVICES.filter((s) => s.isPrimaryCategory);

export function getServiceBySlug(slug: string): ServicePageSpec | undefined {
  return KARNEXUS_SERVICES.find((s) => s.slug === slug);
}
