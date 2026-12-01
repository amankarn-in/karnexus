/**
 * Industry solutions catalog for Karnexus (5 operational sectors).
 * Powers both the /solutions directory and standalone /solutions/:slug SEO landing pages.
 */

import { EstimatorGoalId } from './scopeEstimator';

export interface IndustryModuleSpec {
  title: string;
  description: string;
}

export interface IndustryFaqItem {
  question: string;
  answer: string;
}

export interface IndustryItem {
  id: string;
  path: string;
  number: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  summary: string;
  description: string;
  challenges: string[];
  solutions: string[];
  coreModules: IndustryModuleSpec[];
  integrationTouchpoints: string[];
  relevantSystems: string[];
  recommendedServicePath: string;
  recommendedServiceLabel: string;
  recommendedBlueprintIds: string[];
  recommendedInsightSlugs: string[];
  estimatorGoal: EstimatorGoalId;
  faqs: IndustryFaqItem[];
}

export const KARNEXUS_INDUSTRIES: IndustryItem[] = [
  {
    id: 'manufacturing',
    path: '/solutions/manufacturing',
    number: '01',
    name: 'Manufacturing',
    seoTitle: 'Manufacturing ERP & Production Software Engineering | Karnexus',
    seoDescription:
      'Custom manufacturing ERP, Odoo MRP customization, multi-level BOM tracking, quality inspection gates, and procurement automation engineered for production operations.',
    heroHeadline: 'Synchronize BOMs, shop-floor execution, and inventory accuracy.',
    summary:
      'Production workflows, bill of materials, inventory, procurement, quality checks, and operational reporting.',
    description:
      'Discrete and process manufacturers require synchronized visibility from bill of materials and raw material procurement through shop-floor work orders, quality checkpoints, and finished goods dispatch.',
    challenges: [
      'Multi-level BOM tracking and real-time raw material reservation across plants',
      'Disconnected shop-floor scheduling, quality sign-offs, and accounting cost rollups',
      'Manual reconciliation between production output, scrap, and warehouse stock levels',
    ],
    solutions: [
      'Custom ERP or Odoo MRP workflows modeled around actual routing and quality gates',
      'Automated procurement replenishment triggered by work-order demand and safety stock',
      'Dedicated operational reporting and executive cost-variance dashboards',
    ],
    coreModules: [
      {
        title: 'Multi-Level BOM & Routing Engine',
        description:
          'Versioned bills of materials, sub-assembly dependencies, work-center capacities, and scrap allowances tied directly to stock reservations.',
      },
      {
        title: 'Quality Control & Batch Traceability',
        description:
          'Mandatory incoming material, in-process, and finished-goods inspection checklists with full lot and serial traceability.',
      },
      {
        title: 'MRP Procurement & Vendor Triggers',
        description:
          'Automated purchase requisition and RFQ generation based on real-time production schedules, lead times, and safety stock thresholds.',
      },
      {
        title: 'Plant Costing & Analytical Reporting',
        description:
          'Isolated PostgreSQL analytical views comparing planned vs. actual material consumption, machine hours, and margin per production batch.',
      },
    ],
    integrationTouchpoints: [
      'Barcode / QR Shop-Floor Scanners & Weighing Scales',
      'Odoo MRP, Inventory & Accounting Ledgers',
      'Vendor Portals & Automated Purchase Order Dispatch',
      'Power BI / Metabase Read-Replica Executive Views',
    ],
    relevantSystems: ['Enterprise ERP Engineering', 'Odoo MRP & Inventory', 'PostgreSQL BI Views'],
    recommendedServicePath: '/services/enterprise-software-development',
    recommendedServiceLabel: 'Enterprise Software & ERP',
    recommendedBlueprintIds: ['bespoke-manufacturing-erp', 'analytical-bi-pipeline'],
    recommendedInsightSlugs: ['when-to-build-a-custom-erp', 'custom-erp-vs-off-the-shelf-erp'],
    estimatorGoal: 'enterprise-erp',
    faqs: [
      {
        question: 'Should a manufacturing business choose Odoo MRP or a custom-built ERP?',
        answer:
          'Odoo MRP works well when standard discrete manufacturing, purchasing, and accounting cover 75%+ of your flow. When proprietary shop-floor routing, specialized batch costing, or large operator headcounts make per-seat SaaS licensing expensive, a custom or hybrid ERP delivers better long-term control.',
      },
      {
        question: 'Can you integrate shop-floor barcode scanning without slowing down live ERP tables?',
        answer:
          'Yes. We build lightweight mobile/tablet scanning interfaces backed by optimized FastAPI endpoints and indexed PostgreSQL transactions so high-frequency stock moves record instantaneously without locking accounting reports.',
      },
      {
        question: 'How do you roll out manufacturing software without halting production?',
        answer:
          'We deploy in phases: starting with clean master data (items, BOMs, warehouses), running parallel dry-runs on one production line, and cutting over department-by-department with documented rollback procedures.',
      },
    ],
  },
  {
    id: 'distribution',
    path: '/solutions/distribution',
    number: '02',
    name: 'Distribution & Wholesale',
    seoTitle: 'Distribution & Wholesale ERP, Dealer Portals & Sync | Karnexus',
    seoDescription:
      'Multi-warehouse inventory control, B2B dealer ordering portals, tiered credit approvals, and carrier integrations engineered for wholesale distributors.',
    heroHeadline: 'Keep multi-warehouse stock, dealer orders, and credit controls aligned.',
    summary:
      'Order management, multi-warehouse inventory visibility, dealer portals, and financial workflows.',
    description:
      'High-volume distributors depend on rapid order processing, accurate multi-warehouse allocation, batch/serial traceability, credit controls, and dependable courier integrations.',
    challenges: [
      'Stock discrepancies across warehouses causing backorders and delayed shipments',
      'Manual order entry from B2B dealers, spreadsheets, and field sales teams',
      'Delayed billing due to unverified proof-of-delivery and manual courier tracking',
    ],
    solutions: [
      'Order-to-Cash automation with tiered credit limits and approval workflows',
      'B2B dealer portals for self-service ordering, statements, and live shipment tracking',
      'Courier, logistics, and accounting integrations with automated exception alerts',
    ],
    coreModules: [
      {
        title: 'Multi-Warehouse Allocation & Stock Visibility',
        description:
          'Real-time available-to-promise inventory across regional depots with automated inter-warehouse transfers and batch/expiry FIFO rules.',
      },
      {
        title: 'B2B Dealer & Distributor Self-Service Portal',
        description:
          'Role-scoped web portal where dealers view customer-specific price lists, place repeat orders, download GST/VAT invoices, and track dispatches.',
      },
      {
        title: 'Credit Limit & Margin Governance',
        description:
          'Automated order holds when overdue aging or credit thresholds are exceeded, routed cleanly to finance managers with full audit trails.',
      },
      {
        title: 'Field Sales CRM-to-ERP Sync',
        description:
          'Bi-directional synchronization connecting field sales CRMs with back-office warehouse fulfillment and receivables.',
      },
    ],
    integrationTouchpoints: [
      'CRM Platforms (LeadSquared, Kylas, Freshsales, HubSpot)',
      'Courier & Regional Freight Carrier APIs',
      'Payment Gateways & Automated Bank Reconciliation',
      'Multi-Branch Accounting & Tax Compliance Ledgers',
    ],
    relevantSystems: ['Odoo Sales & Warehouse', 'Custom Dealer Portals', 'System Integration'],
    recommendedServicePath: '/services/custom-erp-development',
    recommendedServiceLabel: 'Custom ERP Development',
    recommendedBlueprintIds: ['crm-to-odoo-sync-architecture', 'logistics-pod-automation'],
    recommendedInsightSlugs: [
      'how-to-integrate-crm-and-erp-systems',
      'custom-erp-vs-off-the-shelf-erp',
    ],
    estimatorGoal: 'enterprise-erp',
    faqs: [
      {
        question: 'Can we give hundreds of B2B dealers portal access without paying per-dealer ERP license fees?',
        answer:
          'Yes. We commonly build a custom React + FastAPI dealer portal decoupled from your back-office ERP so hundreds or thousands of trade buyers can place orders and inspect invoices without per-user ERP license escalation.',
      },
      {
        question: 'How do you handle customer-specific price lists, volume slabs, and credit holds?',
        answer:
          'We model pricing hierarchies, promotional slabs, and real-time receivable aging directly in the relational transactional layer so every portal and sales-rep order validates margins and credit limits before picking begins.',
      },
      {
        question: 'Can you connect our existing field sales CRM with Odoo or a custom ERP?',
        answer:
          'Yes. Our team builds and maintains upgrade-safe CRM-to-ERP connectors with external-ID duplicate prevention, stage mapping, and clear retry logs.',
      },
    ],
  },
  {
    id: 'retail-ecommerce',
    path: '/solutions/retail-ecommerce',
    number: '03',
    name: 'Retail & E-commerce',
    seoTitle: 'Retail & E-Commerce ERP Inventory & Payment Integration | Karnexus',
    seoDescription:
      'Near real-time storefront inventory sync, payment gateway settlement reconciliation, and omnichannel ERP fulfillment architecture for retail and e-commerce brands.',
    heroHeadline: 'Connect storefronts, payment gateways, and ERP warehouses cleanly.',
    summary:
      'Connected commerce, ERP inventory synchronization, payment reconciliation, and fulfillment workflows.',
    description:
      'Omnichannel retail brands need near real-time synchronization between storefronts, payment gateways, shipping aggregators, and ERP accounting so inventory and cash flow stay accurate at scale.',
    challenges: [
      'Overselling caused by lagging inventory sync between webshops and ERP warehouses',
      'Time-consuming reconciliation of gateway settlements, refunds, and COD remittances',
      'Fragmented customer records across storefronts, CRMs, and support channels',
    ],
    solutions: [
      'Near real-time bi-directional storefront and ERP inventory/order connectors',
      'Automated payment gateway reconciliation and fulfillment label generation',
      'Unified customer master data connecting CRM pipelines with ERP billing',
    ],
    coreModules: [
      {
        title: 'Storefront-to-ERP Order & Inventory Gateway',
        description:
          'HMAC-verified webhook ingestion absorbing flash-sale traffic spikes and pushing accurate available-to-promise stock back across channels.',
      },
      {
        title: 'Automated Payment & COD Reconciliation',
        description:
          'Structured matching of gateway payouts, fee deductions, partial refunds, and courier COD remittances directly against ERP invoices.',
      },
      {
        title: 'Unified Returns & Exchange Orchestration',
        description:
          'Automated reverse-pickup triggers, warehouse inspection states, and credit-note issuance synchronized between customer portals and finance.',
      },
      {
        title: 'Omnichannel Customer & Margin Analytics',
        description:
          'Consolidated channel-level profitability reporting across webshops, marketplaces, and retail POS locations.',
      },
    ],
    integrationTouchpoints: [
      'Shopify, WooCommerce & Custom Headless Storefronts',
      'Razorpay, Stripe, Cashfree & Regional Payment Gateways',
      'Shiprocket, Delhivery & Express Shipping Aggregators',
      'Odoo Inventory, Accounting & CRM Connectors',
    ],
    relevantSystems: ['System Integration', 'Payment & Logistics Connectors', 'Python Middleware'],
    recommendedServicePath: '/services/system-integration',
    recommendedServiceLabel: 'System Integration Engineering',
    recommendedBlueprintIds: ['ecommerce-erp-inventory-sync', 'crm-to-odoo-sync-architecture'],
    recommendedInsightSlugs: [
      'how-webhooks-support-business-integrations',
      'common-challenges-third-party-api-integration',
    ],
    estimatorGoal: 'system-integration',
    faqs: [
      {
        question: 'Why use a FastAPI integration gateway instead of connecting Shopify directly to Odoo?',
        answer:
          'During high-traffic campaigns, direct storefront webhooks can saturate ERP worker threads. A lightweight FastAPI + Redis middleware buffers spikes, verifies webhook signatures, prevents duplicate orders, and provides a dead-letter replay queue.',
      },
      {
        question: 'How do you prevent overselling across multiple online channels?',
        answer:
          'We treat the ERP inventory ledger as the single source of truth, calculating reserved vs. available quantities and pushing delta stock updates via queued, rate-limit-aware API workers.',
      },
      {
        question: 'Can you automate payment gateway fee and refund reconciliation?',
        answer:
          'Yes. We ingest settlement webhooks and payout reports to match gross order value, gateway commissions, taxes, and refunds cleanly into accounting journal entries.',
      },
    ],
  },
  {
    id: 'logistics',
    path: '/solutions/logistics',
    number: '04',
    name: 'Logistics & Fulfillment',
    seoTitle: 'Logistics, Carrier API & Fulfillment Automation Engineering | Karnexus',
    seoDescription:
      'Automated courier API integration, waybill generation, real-time tracking webhooks, and digital proof-of-delivery billing workflows for logistics and 3PL teams.',
    heroHeadline: 'Automate carrier dispatch, milestone tracking, and delivery-verified billing.',
    summary:
      'Shipment orchestration, carrier APIs, proof-of-delivery tracking, and dispatch automation.',
    description:
      'Logistics operators, 3PL warehouses, and fulfillment-intensive businesses rely on real-time carrier connectivity, accurate manifest generation, waybill automation, and immediate proof-of-delivery capture.',
    challenges: [
      'Manual label generation and copy-pasting tracking numbers across courier portals',
      'Delayed customer billing and dispute resolution due to paper-based delivery proof',
      'Lack of unified exception visibility across multiple regional and national carriers',
    ],
    solutions: [
      'Automated courier API integration for serviceability, waybills, and label attachments',
      'Webhook-driven tracking milestone sync and digital proof-of-delivery ingestion into ERP',
      'Automated dispatch-to-invoicing triggers and operational SLA exception dashboards',
    ],
    coreModules: [
      {
        title: 'Multi-Carrier Rate & AWB Orchestration',
        description:
          'Automatic serviceability checks, courier selection rules, manifest generation, and shipping label PDFs attached directly to picking records.',
      },
      {
        title: 'Real-Time Tracking Webhook Pipeline',
        description:
          'Idempotent ingestion of carrier scan milestones (Picked, In-Transit, Out for Delivery, NDR, Delivered) mapped into unified operational states.',
      },
      {
        title: 'Digital Proof-of-Delivery & Billing Trigger',
        description:
          'Signed delivery PDFs and recipient confirmations linked automatically to delivery orders, unlocking immediate invoicing and eliminating billing lag.',
      },
      {
        title: 'SLA & Exception Escalation Console',
        description:
          'Automated flagging of stalled shipments, RTO/NDR exceptions, and carrier invoice weight discrepancies for rapid dispatch resolution.',
      },
    ],
    integrationTouchpoints: [
      'Shiprocket, Delhivery, Blue Dart, Aramex & DHL APIs',
      'Odoo Inventory, Delivery Orders & QWeb Packing Slips',
      'WhatsApp / Email Automated Customer Tracking Alerts',
      'Freight Cost Audit & ERP Invoicing Triggers',
    ],
    relevantSystems: ['API & System Integration', 'Logistics Connectors', 'Business Automation'],
    recommendedServicePath: '/services/system-integration',
    recommendedServiceLabel: 'System Integration Engineering',
    recommendedBlueprintIds: ['logistics-pod-automation', 'ecommerce-erp-inventory-sync'],
    recommendedInsightSlugs: [
      'how-webhooks-support-business-integrations',
      'designing-reliable-rest-apis',
    ],
    estimatorGoal: 'system-integration',
    faqs: [
      {
        question: 'Can we integrate multiple regional and international couriers through one unified workflow?',
        answer:
          'Yes. We design a normalized carrier adapter layer inside Python/FastAPI so your warehouse operators follow one consistent packing and dispatch flow regardless of which underlying courier API fulfills the shipment.',
      },
      {
        question: 'How do you handle missed or out-of-order tracking webhooks from carriers?',
        answer:
          'Every webhook handler enforces idempotency keys and state-transition validation, paired with a scheduled reconciliation job that polls any open shipment missing updates beyond its SLA threshold.',
      },
      {
        question: 'Can signed Proof-of-Delivery documents automatically trigger ERP customer invoicing?',
        answer:
          'Yes. Once verified delivery milestones and signed PoD attachments land on the delivery record, our workflow engine can either auto-draft or post invoices according to your finance approval rules.',
      },
    ],
  },
  {
    id: 'professional-services',
    path: '/solutions/professional-services',
    number: '05',
    name: 'Professional Services',
    seoTitle: 'Professional Services ERP, Approvals & Billing Automation | Karnexus',
    seoDescription:
      'CRM-to-project handoff, multi-tier approval governance, utilization tracking, client portals, and automated milestone billing for consultancies and service enterprises.',
    heroHeadline: 'Connect client pipelines, project delivery, and milestone billing seamlessly.',
    summary:
      'Project operations, multi-tier approvals, resource visibility, billing, and business automation.',
    description:
      'Consultancies, engineering firms, and multi-entity service businesses need structured project accounting, milestone approvals, timesheet utilization, and automated client billing.',
    challenges: [
      'Siloed CRM pipelines, project delivery trackers, and invoicing spreadsheets',
      'Multi-level purchase and expense approvals stalled in email threads',
      'Limited real-time visibility into project margins and resource utilization',
    ],
    solutions: [
      'CRM-to-project-to-invoice automation eliminating manual handoffs',
      'Role-based multi-tier approval workflows with full audit logging',
      'Custom client portals and scheduled executive margin reporting',
    ],
    coreModules: [
      {
        title: 'CRM-to-Project Automated Provisioning',
        description:
          'Won deals automatically generate structured project workspaces, budget baselines, billing milestones, and client onboarding checklists.',
      },
      {
        title: 'Multi-Tier Expense & Purchase Governance',
        description:
          'Configurable approval matrices by project budget, department, and legal entity with immutable timestamped sign-off logs.',
      },
      {
        title: 'Utilization, Timesheets & Milestone Billing',
        description:
          'Unified time and deliverable tracking connected directly to retainer schedules, milestone invoices, and revenue recognition reports.',
      },
      {
        title: 'Client Collaboration & Document Portals',
        description:
          'Branded portals giving clients live visibility into deliverables, approval requests, statements of work, and invoice history.',
      },
    ],
    integrationTouchpoints: [
      'LeadSquared, Kylas, Freshsales & HubSpot CRM Connectors',
      'Odoo Project, Timesheets & Multi-Entity Accounting',
      'Automated Email / Slack / Teams Approval Notifications',
      'Executive Margin & Utilization BI Pipelines',
    ],
    relevantSystems: ['CRM Connectors', 'Odoo Project & Accounting', 'Business Automation'],
    recommendedServicePath: '/services/business-process-automation',
    recommendedServiceLabel: 'Business Process Automation',
    recommendedBlueprintIds: ['multi-tier-approval-governance', 'analytical-bi-pipeline'],
    recommendedInsightSlugs: [
      'how-to-integrate-crm-and-erp-systems',
      'planning-application-modernization-project',
    ],
    estimatorGoal: 'modernization',
    faqs: [
      {
        question: 'Can you automate handoffs between our sales CRM and project billing system?',
        answer:
          'Yes. We build deterministic sync pipelines that turn closed-won CRM deals into active project structures, customer accounts, and milestone schedules with zero manual re-entry.',
      },
      {
        question: 'How do multi-entity service firms consolidate project profitability across regions?',
        answer:
          'We pair normalized multi-currency transactional records with an isolated PostgreSQL analytical layer so leadership can compare utilization, burn rate, and net margin across entities in real time.',
      },
      {
        question: 'Can we keep our existing accounting tool while upgrading project operations and portals?',
        answer:
          'Yes. We frequently engineer custom operational portals or approval workflows that synchronize cleanly with Odoo Accounting, Zoho Books, or existing financial ERPs via audited REST APIs.',
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return KARNEXUS_INDUSTRIES.find((item) => item.id === slug);
}
