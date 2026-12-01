/**
 * Structured product catalog for Karnexus Products.
 * Adding or releasing a new Odoo connector only requires updating this file.
 */

export type ProductCategoryId = 'crm' | 'payments' | 'logistics' | 'communication';

export type ProductReleaseStatus = 'Available' | 'Beta' | 'In Development' | 'Planned';

export interface ProductCategoryInfo {
  id: ProductCategoryId;
  title: string;
  shortTitle: string;
  description: string;
  ctaLabel: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ConnectorProduct {
  slug: string;
  technicalName: string;
  platformName: string;
  name: string;
  shortTitle: string;
  category: ProductCategoryId;
  status: ProductReleaseStatus;
  priorityNote?: string;
  headline: string;
  tagline: string;
  overview: string[];
  useCases: string[];
  plannedCapabilities: string[];
  workflowSteps: {
    number: string;
    title: string;
    description: string;
  }[];
  compatibility: {
    odooVersions: string;
    apiIntegration: string;
    hosting: string;
    editions: string;
  };
  securityNotes: string[];
  documentationSections: string[];
  pricingNote: string;
  faqs: ProductFaq[];
  hasDetailPage: boolean;
  storeUrl?: string;
}

export const PRODUCT_CATEGORIES: ProductCategoryInfo[] = [
  {
    id: 'crm',
    title: 'CRM Integrations',
    shortTitle: 'CRM Connectors',
    description:
      'Connect external CRM platforms with Odoo to synchronize leads, contacts, opportunities, and business activities.',
    ctaLabel: 'Explore CRM Connectors',
  },
  {
    id: 'payments',
    title: 'Payment Integrations',
    shortTitle: 'Payment Connectors',
    description:
      'Connect payment providers with business workflows for payment processing, transaction reconciliation, and order management.',
    ctaLabel: 'Explore Payment Connectors',
  },
  {
    id: 'logistics',
    title: 'Logistics Integrations',
    shortTitle: 'Logistics Connectors',
    description:
      'Bring shipping, fulfillment, tracking, and delivery information directly into your ERP inventory and order workflows.',
    ctaLabel: 'Explore Logistics Connectors',
  },
  {
    id: 'communication',
    title: 'Business Communication Integrations',
    shortTitle: 'Communication',
    description:
      'Connect business communication channels with operational workflows, customer records, and service processes.',
    ctaLabel: 'Explore Communication Integrations',
  },
];

export const KARNEXUS_PRODUCTS: ConnectorProduct[] = [
  {
    slug: 'leadsquared-odoo-connector',
    technicalName: 'knx_leadsquared_connector',
    platformName: 'LeadSquared',
    name: 'LeadSquared – Odoo Connector',
    shortTitle: 'LeadSquared ↔ Odoo',
    category: 'crm',
    status: 'Planned',
    priorityNote: 'Initial Product Priority',
    headline: 'Connect LeadSquared with Odoo. Keep your business data in sync.',
    tagline:
      'Bring customer acquisition, sales execution, and ERP operations together with configurable data synchronization between LeadSquared and Odoo.',
    overview: [
      'LeadSquared manages high-velocity lead capture, sales outreach, and customer acquisition workflows. Odoo manages quotations, invoicing, fulfillment, and wider enterprise operations.',
      'The LeadSquared – Odoo Connector is being architected to connect both platforms through structured field mapping, scheduled and event-driven synchronization, and full administrative audit visibility.',
      'Reduce manual re-entry across sales and finance teams while maintaining clean customer records and traceable synchronization logs.',
    ],
    useCases: [
      'Lead synchronization from LeadSquared into Odoo CRM or Contacts',
      'Automated customer creation upon deal qualification or stage transition',
      'Sales team ownership mapping and activity visibility across systems',
      'Configurable custom field mapping without modifying core Odoo models',
    ],
    plannedCapabilities: [
      'Lead and contact synchronization with duplicate prevention rules',
      'Opportunity and sales stage mapping between LeadSquared and Odoo',
      'Configurable field mapping for standard and custom attributes',
      'Scheduled cron synchronization and webhook-triggered event updates',
      'Structured synchronization logs, retry queues, and error alerts',
      'Configurable sync direction and administrative access controls',
    ],
    workflowSteps: [
      {
        number: '01',
        title: 'Connect',
        description:
          'Configure LeadSquared API credentials, region host, and Odoo connection parameters securely in settings.',
      },
      {
        number: '02',
        title: 'Map',
        description:
          'Define relationships between LeadSquared lead/activity fields, stages, and target Odoo models.',
      },
      {
        number: '03',
        title: 'Synchronize',
        description:
          'Execute scheduled batch synchronization or event-driven webhooks according to your operational workflow.',
      },
      {
        number: '04',
        title: 'Monitor',
        description:
          'Review synchronization logs, record status, and error diagnostics directly inside the Odoo backend.',
      },
    ],
    compatibility: {
      odooVersions: 'Targeting Odoo 17.0 & 18.0 (final validated versions published at release)',
      apiIntegration: 'LeadSquared REST API v2',
      hosting: 'Designed for Odoo.sh and Self-Hosted (Docker / VPS / On-Premise)',
      editions: 'Targeting Odoo Community & Enterprise',
    },
    securityNotes: [
      'Uses LeadSquared Access Key and Secret Key authentication stored securely with restricted Odoo administrator access.',
      'All sync payloads, failures, and retries are logged without exposing sensitive authentication headers.',
      'Role-based configuration permissions isolate connector administration from standard CRM users.',
    ],
    documentationSections: [
      'Installation Guide',
      'Configuration & Credentials Guide',
      'Field Mapping Reference',
      'Scheduled & Webhook Sync Guide',
      'Troubleshooting & Log Analysis',
      'Release Changelog',
    ],
    pricingNote:
      'Currently in roadmap planning (Initial Product Priority). Commercial licensing, early-access evaluation, and custom implementation timelines are available on request.',
    faqs: [
      {
        question: 'Is the LeadSquared – Odoo Connector already released?',
        answer:
          'It is currently our initial CRM product priority and in active planning/development. Organizations with immediate requirements can request early access or a tailored implementation.',
      },
      {
        question: 'Will the connector support bidirectional synchronization?',
        answer:
          'Sync direction is designed to be configurable per entity (LeadSquared → Odoo, Odoo → LeadSquared, or bidirectional where supported by your workflow rules).',
      },
      {
        question: 'Can field mapping be customized for custom LeadSquared attributes?',
        answer:
          'Yes. The architecture centers on configurable field mapping so standard and custom CRM attributes map cleanly to Odoo models without core edits.',
      },
      {
        question: 'Which Odoo versions and hosting setups will be supported?',
        answer:
          'Initial validation targets Odoo 17.0 and 18.0 across Community and Enterprise editions on Odoo.sh and self-hosted environments. Official validated versions will be listed upon release.',
      },
      {
        question: 'How do I request early access or technical support?',
        answer:
          'Use the Request Demo / Early Access button on this page or submit a module inquiry through our Odoo Module Support portal.',
      },
    ],
    hasDetailPage: true,
  },
  {
    slug: 'kylas-odoo-connector',
    technicalName: 'knx_kylas_connector',
    platformName: 'Kylas',
    name: 'Kylas – Odoo Connector',
    shortTitle: 'Kylas ↔ Odoo',
    category: 'crm',
    status: 'Planned',
    priorityNote: 'Initial CRM Suite',
    headline: 'Connect Kylas CRM with Odoo. Bridge sales pipelines and ERP operations.',
    tagline:
      'Synchronize leads, contacts, sales ownership, and deal pipelines between Kylas Sales CRM and Odoo with structured logging and control.',
    overview: [
      'Growing sales teams rely on Kylas for structured pipeline execution and lead tracking, while finance, procurement, and fulfillment teams operate in Odoo.',
      'The Kylas – Odoo Connector bridges sales and operational systems by transferring qualified leads, syncing contacts and accounts, and keeping deal milestones aligned with Odoo quotations and orders.',
      'Built around maintainable Odoo inheritance patterns, explicit error handling, and transparent synchronization visibility.',
    ],
    useCases: [
      'Automated lead transfer from Kylas pipelines into Odoo CRM / Sales',
      'Contact and company record synchronization with duplicate checks',
      'Sales ownership assignment and opportunity status updates',
      'Consistent customer master data from initial deal to final invoice',
    ],
    plannedCapabilities: [
      'Lead, contact, and company synchronization between Kylas and Odoo',
      'Deal / opportunity pipeline stage synchronization where configured',
      'Configurable field mapping and ownership assignment rules',
      'Scheduled polling and webhook-triggered event synchronization',
      'Detailed error handling, retry workflows, and synchronization logs',
      'Duplicate management and granular administrative controls',
    ],
    workflowSteps: [
      {
        number: '01',
        title: 'Connect',
        description:
          'Authenticate your Kylas workspace API key inside Odoo integration settings and verify connectivity.',
      },
      {
        number: '02',
        title: 'Map',
        description:
          'Map Kylas lead sources, custom fields, pipeline stages, and owners to corresponding Odoo records.',
      },
      {
        number: '03',
        title: 'Synchronize',
        description:
          'Run automated scheduled jobs or trigger updates on deal milestones and stage transitions.',
      },
      {
        number: '04',
        title: 'Monitor',
        description:
          'Track every synced record, inspect API responses, and resolve exceptions from the Odoo log console.',
      },
    ],
    compatibility: {
      odooVersions: 'Targeting Odoo 17.0 & 18.0 (final validated versions published at release)',
      apiIntegration: 'Kylas CRM REST API',
      hosting: 'Designed for Odoo.sh and Self-Hosted (Docker / VPS / On-Premise)',
      editions: 'Targeting Odoo Community & Enterprise',
    },
    securityNotes: [
      'Authenticates through official Kylas API keys with encrypted/restricted credential storage in Odoo.',
      'Strict permission groups separate configuration administrators from day-to-day sales users.',
      'Idempotent record matching prevents duplicate customer creation during network retries.',
    ],
    documentationSections: [
      'Installation Guide',
      'Kylas API Configuration',
      'Pipeline & Field Mapping Guide',
      'Synchronization Scheduling',
      'Troubleshooting',
      'Changelog',
    ],
    pricingNote:
      'Currently planned as part of the initial Karnexus CRM connector suite. Early-access scoping and custom deployment timelines are available upon request.',
    faqs: [
      {
        question: 'When will the Kylas – Odoo Connector be available?',
        answer:
          'It is part of our initial CRM connector roadmap. Contact us if your team needs early access or a custom Kylas–Odoo integration deployed sooner.',
      },
      {
        question: 'Can we map Kylas deal stages to Odoo quotation or sales order creation?',
        answer:
          'Yes — stage-triggered workflow actions and customizable field mapping are core design goals of the connector.',
      },
      {
        question: 'Does it work on Odoo.sh and self-hosted deployments?',
        answer:
          'Yes, it is engineered as a standard self-contained Odoo addon compatible with Odoo.sh and Docker/VPS self-hosted installations.',
      },
      {
        question: 'How are duplicate contacts handled?',
        answer:
          'Configurable matching keys (such as email, phone, or external Kylas ID) prevent duplicate partner records across synchronization runs.',
      },
    ],
    hasDetailPage: true,
  },
  {
    slug: 'freshsales-odoo-connector',
    technicalName: 'knx_freshsales_connector',
    platformName: 'Freshsales',
    name: 'Freshsales – Odoo Connector',
    shortTitle: 'Freshsales ↔ Odoo',
    category: 'crm',
    status: 'Planned',
    priorityNote: 'Initial CRM Suite',
    headline: 'Connect Freshsales with Odoo. Unify CRM engagement and ERP operations.',
    tagline:
      'Align customer contacts, sales accounts, deals, and engagement history between Freshworks Freshsales and Odoo business workflows.',
    overview: [
      'Freshsales gives commercial teams visibility into prospect engagement and deal velocity. Odoo executes order processing, inventory allocation, billing, and accounting.',
      'The Freshsales – Odoo Connector links both environments so contact updates, accounts, and won deals move seamlessly into Odoo without spreadsheet exports or manual copy-pasting.',
      'Engineered for operational reliability with configurable mapping, clear sync direction rules, and complete audit logging.',
    ],
    useCases: [
      'Contact and account synchronization between Freshsales and Odoo Partners',
      'Lead and deal transfer into Odoo quotations upon stage progression',
      'Sales activity visibility across customer service and fulfillment teams',
      'Configurable custom attribute mapping for industry-specific fields',
    ],
    plannedCapabilities: [
      'Contact, account, and lead synchronization with external ID tracking',
      'Deal-to-quotation / opportunity alignment where configured',
      'Configurable field mapping and transformation rules',
      'Scheduled synchronization intervals and webhook event support',
      'Structured synchronization logs, retry mechanisms, and failure visibility',
      'Duplicate detection and role-based administrative controls',
    ],
    workflowSteps: [
      {
        number: '01',
        title: 'Connect',
        description:
          'Enter your Freshsales domain and API token inside Odoo settings and test authentication.',
      },
      {
        number: '02',
        title: 'Map',
        description:
          'Configure mappings between Freshsales contacts, accounts, deals, and Odoo records.',
      },
      {
        number: '03',
        title: 'Synchronize',
        description:
          'Activate scheduled or event-driven synchronization aligned to your sales-to-operations handoff.',
      },
      {
        number: '04',
        title: 'Monitor',
        description:
          'Audit synchronized records, check API rate-limit handling, and review error logs in one view.',
      },
    ],
    compatibility: {
      odooVersions: 'Targeting Odoo 17.0 & 18.0 (final validated versions published at release)',
      apiIntegration: 'Freshsales / Freshworks CRM REST API',
      hosting: 'Designed for Odoo.sh and Self-Hosted (Docker / VPS / On-Premise)',
      editions: 'Targeting Odoo Community & Enterprise',
    },
    securityNotes: [
      'Uses official Freshsales API token authentication with administrator-only credential visibility.',
      'Built-in rate-limit awareness and exponential retry safeguards protect API stability.',
      'Clean modular architecture with zero modifications to core Odoo source files.',
    ],
    documentationSections: [
      'Installation Guide',
      'Freshsales API Token Setup',
      'Entity & Field Mapping Guide',
      'Synchronization Operations',
      'Troubleshooting',
      'Changelog',
    ],
    pricingNote:
      'Currently planned as part of the initial Karnexus CRM connector suite. Reach out for early-access updates or bespoke Freshsales–Odoo integration delivery.',
    faqs: [
      {
        question: 'Is the Freshsales – Odoo Connector ready to purchase today?',
        answer:
          'It is currently in our planned initial CRM suite. You can request early-access notification or engage Karnexus Engineering for an immediate custom integration.',
      },
      {
        question: 'Can it sync both Freshsales Accounts and Contacts into Odoo?',
        answer:
          'Yes — mapping Freshsales Accounts to parent companies and Contacts to child contacts in Odoo Partners is part of the core schema design.',
      },
      {
        question: 'How does the connector handle API rate limits?',
        answer:
          'Sync jobs batch requests responsibly and track checkpoints so rate-limited calls resume cleanly without duplicating or dropping records.',
      },
      {
        question: 'How do I get technical support or request custom fields?',
        answer:
          'Submit a query via our Product Support page or request a technical consultation through our Contact page.',
      },
    ],
    hasDetailPage: true,
  },
  // Planned Roadmap Portfolio — Payment, Logistics & Communication
  {
    slug: 'razorpay-odoo-connector',
    technicalName: 'knx_razorpay_connector',
    platformName: 'Razorpay',
    name: 'Razorpay – Odoo Connector',
    shortTitle: 'Razorpay ↔ Odoo',
    category: 'payments',
    status: 'Planned',
    headline: 'Connect Razorpay payments with Odoo invoicing and reconciliation.',
    tagline:
      'Payment links, webhook confirmation, settlement tracking, and automated invoice reconciliation inside Odoo.',
    overview: [
      'Planned payment gateway integration connecting Razorpay checkout, payment links, and settlement webhooks directly with Odoo Sales and Accounting.',
    ],
    useCases: [
      'Automated payment link generation on Odoo quotations and invoices',
      'Webhook-verified payment confirmation and invoice reconciliation',
      'Refund and settlement reference tracking inside Odoo',
      'Payment links embedded directly on Odoo quotations and customer portal invoices',
    ],
    plannedCapabilities: [
      'HMAC-SHA256 signed webhook verification for payment capture, failure, and refund events',
      'Automated invoice payment registration and journal reconciliation inside Odoo Accounting',
      'Payment Link & QR generation from Odoo Sales Orders and Invoices',
      'Settlement payout batch reference mapping with gateway fee visibility',
      'Idempotent transaction logging preventing duplicate payment postings',
    ],
    workflowSteps: [
      {
        number: '01',
        title: 'API Credentials & Webhook Secret Setup',
        description:
          'Configure scoped Razorpay Key ID, Key Secret, and Webhook Signing Secret inside Odoo Settings mapped to the target payment journal.',
      },
      {
        number: '02',
        title: 'Payment Link or Checkout Initiation',
        description:
          'Generate Razorpay payment links directly from Odoo quotations, invoices, or customer portals with embedded Odoo reference metadata.',
      },
      {
        number: '03',
        title: 'HMAC-Verified Payment Capture',
        description:
          'Incoming Razorpay webhooks are cryptographically verified, deduplicated by Razorpay payment ID, and matched to the corresponding Odoo invoice.',
      },
      {
        number: '04',
        title: 'Settlement & Refund Reconciliation',
        description:
          'Capture settlement references, gateway fees, GST components, and partial or full refunds cleanly in Odoo Accounting audit trails.',
      },
    ],
    compatibility: {
      odooVersions: 'Planned for Odoo 17.0 & 18.0',
      apiIntegration: 'Razorpay REST API & Signed Webhooks',
      hosting: 'Odoo.sh & Self-Hosted',
      editions: 'Community & Enterprise',
    },
    securityNotes: [
      'Mandatory HMAC-SHA256 webhook signature verification before processing any payment event.',
      'Strict idempotency guard on Razorpay payment and refund IDs to prevent duplicate journal entries.',
      'Scoped API credentials stored with restricted Odoo administrator access and masked log output.',
    ],
    documentationSections: [
      'Razorpay Key & Webhook Configuration Guide',
      'Payment Journal & Fee Account Mapping',
      'Partial Refund & Settlement Reconciliation Workflow',
      'Webhook Retry & Exception Log Monitoring',
    ],
    pricingNote:
      'Planned roadmap product. Custom Razorpay–Odoo integration is available immediately via Karnexus Engineering.',
    faqs: [
      {
        question: 'Does the Razorpay connector support both Odoo Community and Enterprise?',
        answer:
          'Yes. The connector is engineered for Odoo 17.0 and 18.0 across both Community and Enterprise editions on Odoo.sh or self-hosted deployments.',
      },
      {
        question: 'How does it prevent duplicate payment entries if Razorpay retries a webhook?',
        answer:
          'Every incoming webhook event is validated via HMAC-SHA256 signature and checked against stored Razorpay payment/event IDs before creating or reconciling an Odoo payment record.',
      },
      {
        question: 'Can we reconcile Razorpay gateway fees and settlements automatically?',
        answer:
          'Yes. Settlement references and fee components are designed to map cleanly to configured Odoo accounting journals so finance teams avoid manual spreadsheet matching.',
      },
      {
        question: 'Can Karnexus implement a custom Razorpay–Odoo integration before the packaged release?',
        answer:
          'Yes. Our engineering team regularly builds and deploys upgrade-safe Razorpay payment and reconciliation workflows tailored to your Indian GST and Odoo Accounting setup.',
      },
    ],
    hasDetailPage: true,
  },
  {
    slug: 'stripe-odoo-connector',
    technicalName: 'knx_stripe_connector',
    platformName: 'Stripe',
    name: 'Stripe – Odoo Connector',
    shortTitle: 'Stripe ↔ Odoo',
    category: 'payments',
    status: 'Planned',
    priorityNote: 'Global Payments Priority',
    headline: 'Synchronize Stripe payments, subscriptions, payouts, and disputes cleanly with Odoo.',
    tagline:
      'Multi-currency payment capture, webhook-verified invoice matching, payout fee reconciliation, and subscription billing alignment for Odoo 17 & 18.',
    overview: [
      'Global SaaS, e-commerce, and B2B businesses running Stripe alongside Odoo often struggle with reconciling multi-currency payouts, partial refunds, processing fees, and recurring subscription invoices across regions.',
      'The planned Karnexus Stripe – Odoo Connector links Stripe PaymentIntents, Checkout Sessions, Invoices, and Balance Transactions with Odoo Accounting and Sales using strict cryptographic webhook verification and idempotent event handling.',
    ],
    useCases: [
      'Multi-currency invoice payment collection for Europe, North America, and Middle East buyers',
      'Automated Stripe payout and processing-fee reconciliation into Odoo Accounting journals',
      'Recurring subscription invoice and renewal status alignment between Stripe Billing and Odoo',
      'Real-time refund and chargeback dispute alerts logged directly on customer invoices',
    ],
    plannedCapabilities: [
      'Stripe webhook signature verification (Stripe-Signature header) with replay-window checks',
      'Automated multi-currency payout, FX fee, and Stripe processing-fee journal mapping',
      'Checkout Session & Payment Link generation tied directly to Odoo quotations and invoices',
      'Stripe Billing subscription lifecycle and invoice sync with Odoo sales/accounting records',
      'Dead-letter event log with one-click retry for transient ERP locks',
    ],
    workflowSteps: [
      {
        number: '01',
        title: 'Scoped API Key & Webhook Endpoint Setup',
        description:
          'Connect your Stripe restricted API key and signing secret inside Odoo while mapping currencies and fee expense accounts.',
      },
      {
        number: '02',
        title: 'Checkout & Invoice Link Synchronization',
        description:
          'Attach Stripe Checkout or Payment Links to Odoo sales orders and customer invoices with structured metadata for deterministic matching.',
      },
      {
        number: '03',
        title: 'Signed Event & Balance Transaction Ingestion',
        description:
          'Verify incoming Stripe events cryptographically, register payments idempotently, and capture exact net amounts and processing fees.',
      },
      {
        number: '04',
        title: 'Payout Reconciliation & Dispute Tracking',
        description:
          'Match Stripe bank payouts against grouped invoice payments and surface refunds or chargebacks immediately inside Odoo chatter.',
      },
    ],
    compatibility: {
      odooVersions: 'Planned for Odoo 17.0 & 18.0',
      apiIntegration: 'Stripe REST API & Signed Webhooks',
      hosting: 'Odoo.sh & Self-Hosted',
      editions: 'Community & Enterprise',
    },
    securityNotes: [
      'Strict Stripe-Signature HMAC verification with timestamp tolerance to block replay attacks.',
      'Zero raw cardholder data stored in Odoo — all payment methods remain tokenized inside Stripe.',
      'Restricted Stripe API keys and audit-logged event replay queues for finance governance.',
    ],
    documentationSections: [
      'Restricted Stripe API Key & Webhook Configuration',
      'Multi-Currency Payout & Fee Accounting Setup',
      'Stripe Billing & Subscription Sync Reference',
      'Refund, Dispute & Audit Log Diagnostics',
    ],
    pricingNote:
      'Planned roadmap product. Custom Stripe–Odoo integration is available immediately via Karnexus Engineering.',
    faqs: [
      {
        question: 'How is this different from basic out-of-the-box Stripe checkout?',
        answer:
          'Standard checkout records a payment, but finance teams still reconcile payout batches, Stripe fees, multi-currency FX differences, and Stripe Billing subscriptions manually. This connector focuses on end-to-end accounting reconciliation and webhook reliability.',
      },
      {
        question: 'Does Odoo store any sensitive credit card details?',
        answer:
          'No. All payment collection and tokenization occur directly on Stripe-hosted surfaces so your Odoo environment avoids unnecessary PCI scope.',
      },
      {
        question: 'Can it handle multi-currency European and North American entities?',
        answer:
          'Yes. Currency journals, Stripe fee accounts, and balance transaction exchange rates are structured for multi-company and multi-currency Odoo deployments.',
      },
      {
        question: 'Can Karnexus build a custom Stripe–Odoo sync right now?',
        answer:
          'Yes. We engineer custom upgrade-safe Stripe and Odoo accounting/subscription integrations for global clients while this packaged connector progresses through our roadmap.',
      },
    ],
    hasDetailPage: true,
  },
  {
    slug: 'cashfree-odoo-connector',
    technicalName: 'knx_cashfree_connector',
    platformName: 'Cashfree',
    name: 'Cashfree – Odoo Connector',
    shortTitle: 'Cashfree ↔ Odoo',
    category: 'payments',
    status: 'Planned',
    headline: 'Connect Cashfree payment processing with Odoo orders and accounting.',
    tagline:
      'Automated payment capture, order status synchronization, and settlement visibility in Odoo.',
    overview: [
      'Planned connector integrating Cashfree Payments into Odoo sales orders, customer portals, and accounting workflows.',
    ],
    useCases: [
      'Payment gateway capture for Odoo e-commerce and invoices',
      'Automated webhook reconciliation and payment logs',
    ],
    plannedCapabilities: [
      'Verified payment status callbacks',
      'Automated invoice payment matching',
    ],
    workflowSteps: [],
    compatibility: {
      odooVersions: 'Planned for Odoo 17.0 & 18.0',
      apiIntegration: 'Cashfree Payments API',
      hosting: 'Odoo.sh & Self-Hosted',
      editions: 'Community & Enterprise',
    },
    securityNotes: ['Cryptographic webhook validation and restricted secret management.'],
    documentationSections: [],
    pricingNote: 'Planned roadmap product. Custom Cashfree–Odoo integration available via Karnexus Engineering.',
    faqs: [],
    hasDetailPage: false,
  },
  {
    slug: 'payu-odoo-connector',
    technicalName: 'knx_payu_connector',
    platformName: 'PayU',
    name: 'PayU – Odoo Connector',
    shortTitle: 'PayU ↔ Odoo',
    category: 'payments',
    status: 'Planned',
    headline: 'Integrate PayU transactions cleanly with Odoo sales and billing.',
    tagline:
      'Order payment capture, hash-verified callbacks, and transaction audit trails inside Odoo.',
    overview: [
      'Planned payment connector aligning PayU checkout and callback notifications with Odoo invoices and payment journals.',
    ],
    useCases: [
      'Online invoice payment collection via PayU',
      'Automated transaction verification and journal logging',
    ],
    plannedCapabilities: [
      'Hash-verified callback handling',
      'Payment status tracking and reconciliation logs',
    ],
    workflowSteps: [],
    compatibility: {
      odooVersions: 'Planned for Odoo 17.0 & 18.0',
      apiIntegration: 'PayU API',
      hosting: 'Odoo.sh & Self-Hosted',
      editions: 'Community & Enterprise',
    },
    securityNotes: ['Strict hash verification on all payment callbacks.'],
    documentationSections: [],
    pricingNote: 'Planned roadmap product. Custom PayU–Odoo integration available via Karnexus Engineering.',
    faqs: [],
    hasDetailPage: false,
  },
  {
    slug: 'shiprocket-odoo-connector',
    technicalName: 'knx_shiprocket_connector',
    platformName: 'Shiprocket',
    name: 'Shiprocket – Odoo Connector',
    shortTitle: 'Shiprocket ↔ Odoo',
    category: 'logistics',
    status: 'Planned',
    priorityNote: 'Fulfillment Automation Priority',
    headline: 'Bring Shiprocket fulfillment, labels, and tracking into Odoo Inventory.',
    tagline:
      'Automate AWB generation, courier selection, shipping labels, and live delivery status updates inside Odoo delivery orders.',
    overview: [
      'High-volume retail and wholesale teams lose hours every day copying addresses, package weights, and tracking numbers manually between Odoo Inventory and Shiprocket.',
      'The planned Karnexus Shiprocket – Odoo Connector links Odoo delivery pickings directly with Shiprocket order creation, courier serviceability checks, AWB assignment, shipping label PDFs, and real-time webhook tracking updates.',
    ],
    useCases: [
      'One-click shipment creation and AWB assignment from Odoo Delivery Orders',
      'Automated courier recommendation based on pincode serviceability, weight, and SLA',
      'Shipping label and manifest PDFs attached directly onto Odoo stock pickings',
      'Real-time delivery, NDR, and RTO status webhooks synced back into Odoo operations',
    ],
    plannedCapabilities: [
      'Automated Shiprocket order creation and pickup scheduling from Odoo Inventory',
      'AWB generation, shipping label PDF attachment, and batch manifest export',
      'Live tracking milestone updates (Picked, In-Transit, Out for Delivery, Delivered, RTO) via webhooks',
      'COD order metadata sync and cancellation/return handling',
      'Structured API request/response audit logs for warehouse troubleshooting',
    ],
    workflowSteps: [
      {
        number: '01',
        title: 'API Authentication & Warehouse Mapping',
        description:
          'Configure scoped Shiprocket API credentials and map Odoo stock warehouses to registered Shiprocket pickup locations.',
      },
      {
        number: '02',
        title: 'Serviceability Check & AWB Assignment',
        description:
          'Validate destination pincode serviceability directly on the Odoo delivery order and assign the optimal courier AWB automatically or on click.',
      },
      {
        number: '03',
        title: 'Label Attachment & Pickup Manifest',
        description:
          'Fetch shipping label PDFs onto the Odoo picking chatter and trigger courier pickup manifests without leaving Odoo.',
      },
      {
        number: '04',
        title: 'Live Tracking Webhooks & PoD Sync',
        description:
          'Ingest idempotent Shiprocket tracking webhooks so sales, support, and billing teams see exact delivery and RTO states inside Odoo.',
      },
    ],
    compatibility: {
      odooVersions: 'Planned for Odoo 17.0 & 18.0',
      apiIntegration: 'Shiprocket REST API & Webhooks',
      hosting: 'Odoo.sh & Self-Hosted',
      editions: 'Community & Enterprise',
    },
    securityNotes: [
      'Automated API token refresh lifecycle with encrypted credential storage in Odoo.',
      'Webhook token verification and idempotent tracking-state transition guards.',
      'Complete dispatch, AWB, and error audit trails per stock picking.',
    ],
    documentationSections: [
      'Shiprocket API Account & Pickup Location Mapping',
      'Courier Rule Configuration & Label Printing',
      'Tracking Webhook & NDR/RTO Exception Setup',
      'Multi-Warehouse Dispatch Troubleshooting',
    ],
    pricingNote:
      'Planned roadmap product. Custom Shiprocket–Odoo integration is available immediately via Karnexus Engineering.',
    faqs: [
      {
        question: 'Can warehouse staff generate shipping labels directly inside Odoo Inventory?',
        answer:
          'Yes. Once a delivery picking is packed, AWB generation and shipping label PDF downloads happen directly inside the Odoo Delivery Order without switching portals.',
      },
      {
        question: 'How does the connector handle multi-warehouse pickup locations?',
        answer:
          'Each Odoo warehouse maps to its corresponding Shiprocket pickup location code so shipments always dispatch from the correct regional depot.',
      },
      {
        question: 'Are COD orders and RTO/NDR exceptions tracked back in Odoo?',
        answer:
          'Yes. COD amounts are transmitted during order creation, and NDR or RTO webhook milestones update the picking status so dispatch and finance teams can act immediately.',
      },
      {
        question: 'Can we deploy a Shiprocket–Odoo integration now before general product release?',
        answer:
          'Yes. Karnexus Engineering builds and supports custom upgrade-safe Shiprocket and multi-carrier integrations for Odoo 17 and 18 deployments.',
      },
    ],
    hasDetailPage: true,
  },
  {
    slug: 'delhivery-odoo-connector',
    technicalName: 'knx_delhivery_connector',
    platformName: 'Delhivery',
    name: 'Delhivery – Odoo Connector',
    shortTitle: 'Delhivery ↔ Odoo',
    category: 'logistics',
    status: 'Planned',
    headline: 'Automate Delhivery dispatch, waybills, and delivery tracking from Odoo.',
    tagline:
      'Connect warehouse fulfillment and courier tracking between Delhivery and Odoo Inventory.',
    overview: [
      'Planned logistics connector enabling automated waybill generation, serviceability checks, manifest creation, and delivery status synchronization in Odoo.',
    ],
    useCases: [
      'Pincode serviceability checks and automated waybill assignment',
      'Packing slip generation and live courier milestone updates in Odoo',
    ],
    plannedCapabilities: [
      'Waybill creation and shipment manifest export',
      'Automated delivery milestone syncing onto stock pickings',
    ],
    workflowSteps: [],
    compatibility: {
      odooVersions: 'Planned for Odoo 17.0 & 18.0',
      apiIntegration: 'Delhivery Surface & Express APIs',
      hosting: 'Odoo.sh & Self-Hosted',
      editions: 'Community & Enterprise',
    },
    securityNotes: ['Authenticated API token storage and detailed dispatch audit logs.'],
    documentationSections: [],
    pricingNote: 'Planned roadmap product. Custom Delhivery–Odoo integration available via Karnexus Engineering.',
    faqs: [],
    hasDetailPage: false,
  },
  {
    slug: 'whatsapp-odoo-integration',
    technicalName: 'knx_whatsapp_integration',
    platformName: 'WhatsApp Business',
    name: 'WhatsApp Business – Odoo Integration',
    shortTitle: 'WhatsApp Business ↔ Odoo',
    category: 'communication',
    status: 'Planned',
    headline: 'Connect WhatsApp Business messaging with Odoo operational workflows.',
    tagline:
      'Send template notifications for quotations, invoices, and deliveries while logging customer communication against Odoo records.',
    overview: [
      'Planned business communication integration linking the official WhatsApp Business Cloud API with Odoo CRM, Sales, Invoicing, and Helpdesk records.',
    ],
    useCases: [
      'Automated order confirmation, invoice PDF, and shipment tracking messages',
      'Centralized communication logs attached directly to Odoo chatter records',
    ],
    plannedCapabilities: [
      'Approved template messaging triggered by Odoo workflow states',
      'Webhook delivery receipt tracking and chatter history',
    ],
    workflowSteps: [],
    compatibility: {
      odooVersions: 'Planned for Odoo 17.0 & 18.0',
      apiIntegration: 'WhatsApp Business Cloud API',
      hosting: 'Odoo.sh & Self-Hosted',
      editions: 'Community & Enterprise',
    },
    securityNotes: ['Webhook signature verification and Meta Cloud API token isolation.'],
    documentationSections: [],
    pricingNote: 'Planned roadmap product. Custom WhatsApp–Odoo integration available via Karnexus Engineering.',
    faqs: [],
    hasDetailPage: false,
  },
];

export function getProductBySlug(slug: string): ConnectorProduct | undefined {
  return KARNEXUS_PRODUCTS.find((p) => p.slug === slug);
}
