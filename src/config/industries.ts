/**
 * Industry solutions catalog for Karnexus.
 */

export interface IndustryItem {
  id: string;
  number: string;
  name: string;
  summary: string;
  description: string;
  challenges: string[];
  solutions: string[];
  relevantSystems: string[];
}

export const KARNEXUS_INDUSTRIES: IndustryItem[] = [
  {
    id: 'manufacturing',
    number: '01',
    name: 'Manufacturing',
    summary:
      'Production workflows, inventory, procurement, quality processes, and operational reporting.',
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
    relevantSystems: ['Custom ERP Engineering', 'Odoo MRP & Inventory', 'PostgreSQL BI Views'],
  },
  {
    id: 'distribution',
    number: '02',
    name: 'Distribution & Wholesale',
    summary:
      'Order management, inventory visibility, warehouse operations, and financial workflows.',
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
    relevantSystems: ['Odoo Sales & Warehouse', 'Logistics Integrations', 'Custom Dealer Portals'],
  },
  {
    id: 'retail-ecommerce',
    number: '03',
    name: 'Retail & E-commerce',
    summary:
      'Connected commerce, ERP operations, payment processing, and fulfillment workflows.',
    description:
      'Omnichannel retail brands need real-time synchronization between storefronts, payment gateways, shipping aggregators, and ERP accounting so inventory and cash flow stay accurate at scale.',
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
    relevantSystems: ['API & System Integration', 'Payment & Logistics Connectors', 'Python Middleware'],
  },
  {
    id: 'professional-services',
    number: '04',
    name: 'Professional Services',
    summary:
      'Project operations, approvals, resource management, billing, and business automation.',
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
    relevantSystems: ['CRM Connectors', 'Odoo Project & Accounting', 'Python Workflow Automation'],
  },
];
