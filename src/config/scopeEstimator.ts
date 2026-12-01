/**
 * Karnexus Interactive Project Scope Estimator — Deterministic Engineering Rules Engine
 * Produces transparent architectural recommendations, phased delivery windows,
 * team pod shape, and safe sessionStorage handoff into /project-enquiry.
 */

export type EstimatorGoalId =
  | 'enterprise-erp'
  | 'custom-web-saas'
  | 'system-integration'
  | 'odoo-project'
  | 'modernization'
  | 'dedicated-team';

export type EstimatorScaleId = 'focused' | 'multi-team' | 'enterprise';

export type EstimatorPlatformId = 'custom-built' | 'odoo-erp' | 'hybrid' | 'recommend';

export type EstimatorTimelineId = 'immediate' | '1-3-months' | '3-6-months' | 'exploratory';

export type EstimatorIntegrationId =
  | 'crm'
  | 'payments'
  | 'ecommerce'
  | 'logistics'
  | 'accounting-bi'
  | 'legacy-db';

export interface EstimatorOption<T extends string> {
  id: T;
  label: string;
  subtitle: string;
  meta?: string;
}

export interface ScopeEstimatorAnswers {
  goal: EstimatorGoalId | '';
  sector: string;
  scale: EstimatorScaleId | '';
  integrations: EstimatorIntegrationId[];
  platformPreference: EstimatorPlatformId | '';
  timeline: EstimatorTimelineId | '';
}

export interface DeliveryPhase {
  phase: string;
  title: string;
  duration: string;
  deliverables: string[];
}

export interface ScopeEstimateResult {
  recommendedTrack: string;
  trackSummary: string;
  platformGuidanceTitle: string;
  platformGuidanceBody: string;
  indicativeDuration: string;
  teamComposition: string[];
  recommendedStack: string[];
  phases: DeliveryPhase[];
  enquiryCategory: string;
  enquiryTimelineValue: string;
  recommendedServicePath: string;
  recommendedServiceLabel: string;
  recommendedBlueprintId: string;
  recommendedInsightSlug: string;
  briefSummaryText: string;
}

export interface StoredScopeBrief {
  createdAt: string;
  recommendedTrack: string;
  indicativeDuration: string;
  enquiryCategory: string;
  enquiryTimelineValue: string;
  summaryText: string;
}

export const SCOPE_BRIEF_STORAGE_KEY = 'knx_scope_brief_v1';

export const GOAL_OPTIONS: EstimatorOption<EstimatorGoalId>[] = [
  {
    id: 'enterprise-erp',
    label: 'Enterprise Software & ERP',
    subtitle: 'Custom ERP core, inventory, manufacturing, procurement, or multi-branch operations.',
    meta: 'Core Systems',
  },
  {
    id: 'custom-web-saas',
    label: 'Custom Web Application / SaaS',
    subtitle: 'Customer portals, dealer portals, internal operational apps, or B2B SaaS MVPs.',
    meta: 'Product Engineering',
  },
  {
    id: 'system-integration',
    label: 'System & API Integration',
    subtitle: 'Bi-directional sync across ERP, CRM, storefronts, payment gateways, or couriers.',
    meta: 'Middleware & APIs',
  },
  {
    id: 'odoo-project',
    label: 'Odoo Implementation & Customization',
    subtitle: 'Odoo 17/18 deployment, upgrade-safe custom modules, version migration, or connectors.',
    meta: 'Odoo Specialization',
  },
  {
    id: 'modernization',
    label: 'Legacy Modernization & Automation',
    subtitle: 'Replace fragile spreadsheets or legacy software with cloud-ready workflows and CI/CD.',
    meta: 'Cloud & Modernization',
  },
  {
    id: 'dedicated-team',
    label: 'Dedicated Engineering Team',
    subtitle: 'Long-term Python, React, integration, or Odoo engineers embedded into your sprints.',
    meta: 'Engineering Partnership',
  },
];

export const SECTOR_OPTIONS: EstimatorOption<string>[] = [
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    subtitle: 'BOMs, shop-floor routing, procurement, and quality control.',
  },
  {
    id: 'distribution',
    label: 'Distribution & Wholesale',
    subtitle: 'Multi-warehouse stock, dealer portals, credit limits, and dispatch.',
  },
  {
    id: 'retail-ecommerce',
    label: 'Retail & E-commerce',
    subtitle: 'Storefront sync, payment reconciliation, and omnichannel fulfillment.',
  },
  {
    id: 'logistics',
    label: 'Logistics & Fulfillment',
    subtitle: 'Carrier APIs, waybills, tracking webhooks, and PoD billing.',
  },
  {
    id: 'professional-services',
    label: 'Professional Services',
    subtitle: 'Project operations, multi-tier approvals, utilization, and billing.',
  },
  {
    id: 'technology-saas',
    label: 'Technology / SaaS / Other B2B',
    subtitle: 'Digital product engineering, partner platforms, or cross-industry operations.',
  },
];

export const SCALE_OPTIONS: EstimatorOption<EstimatorScaleId>[] = [
  {
    id: 'focused',
    label: 'Focused Operational Scope',
    subtitle: '1–2 core workflows, up to ~25 active users, single legal entity or MVP launch.',
    meta: 'Lean Footprint',
  },
  {
    id: 'multi-team',
    label: 'Multi-Department Operations',
    subtitle: '3–6 interconnected departments, 25–150 users, custom roles, and approval gates.',
    meta: 'Growth Scale',
  },
  {
    id: 'enterprise',
    label: 'Multi-Entity / High-Volume Enterprise',
    subtitle: 'Multiple warehouses/branches, 150+ users, strict audit trails, and high API volume.',
    meta: 'Enterprise Scale',
  },
];

export const INTEGRATION_OPTIONS: EstimatorOption<EstimatorIntegrationId>[] = [
  {
    id: 'crm',
    label: 'External CRM Sync',
    subtitle: 'LeadSquared, Kylas, Freshsales, HubSpot, or Salesforce lead-to-order sync.',
  },
  {
    id: 'payments',
    label: 'Payment Gateways',
    subtitle: 'Razorpay, Stripe, PayTabs, Cashfree, or automated settlement reconciliation.',
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce Storefronts',
    subtitle: 'Shopify, WooCommerce, Magento, or B2B catalog and inventory sync.',
  },
  {
    id: 'logistics',
    label: 'Courier & Carrier APIs',
    subtitle: 'Shiprocket, Delhivery, DHL/Aramex waybills, tracking webhooks, and PoD.',
  },
  {
    id: 'accounting-bi',
    label: 'Accounting & BI Reporting',
    subtitle: 'Read replicas, Power BI / Metabase views, Tally/Zoho/ERP ledger bridges.',
  },
  {
    id: 'legacy-db',
    label: 'Legacy Systems / Custom APIs',
    subtitle: 'Existing SQL databases, CSV/SFTP pipelines, or proprietary partner APIs.',
  },
];

export const PLATFORM_OPTIONS: EstimatorOption<EstimatorPlatformId>[] = [
  {
    id: 'custom-built',
    label: 'Custom-Built Software (Full IP Ownership)',
    subtitle: 'Tailored Python (FastAPI/Django) + PostgreSQL + React with zero per-seat ERP fees.',
    meta: 'Zero License Lock-In',
  },
  {
    id: 'odoo-erp',
    label: 'Odoo ERP (Community or Enterprise)',
    subtitle: 'Accelerate standard accounting, inventory, and sales with upgrade-safe custom modules.',
    meta: 'Proven ERP Core',
  },
  {
    id: 'hybrid',
    label: 'Hybrid (Odoo Core + Custom API / Portals)',
    subtitle: 'Use Odoo for back-office ledger & stock while decoupling portals or high-volume APIs.',
    meta: 'Best of Both',
  },
  {
    id: 'recommend',
    label: 'Recommend the Best Architecture for Us',
    subtitle: 'Let Karnexus suggest the cleanest custom, Odoo, or hybrid pattern for your scope.',
    meta: 'Engineering Advisory',
  },
];

export const TIMELINE_OPTIONS: EstimatorOption<EstimatorTimelineId>[] = [
  {
    id: 'immediate',
    label: 'Immediate Start (Within 30 Days)',
    subtitle: 'Ready for discovery workshop and rapid sprint kickoff.',
    meta: 'Priority Track',
  },
  {
    id: '1-3-months',
    label: '1 to 3 Months',
    subtitle: 'Targeting a live Phase 1 production release within the quarter.',
    meta: 'Standard Cadence',
  },
  {
    id: '3-6-months',
    label: '3 to 6 Months',
    subtitle: 'Structured multi-phase rollout across departments or entities.',
    meta: 'Phased Rollout',
  },
  {
    id: 'exploratory',
    label: 'Planning & Architecture Discovery',
    subtitle: 'Comparing approaches and preparing an internal roadmap or business case.',
    meta: 'Advisory Phase',
  },
];

export const DEFAULT_ESTIMATOR_ANSWERS: ScopeEstimatorAnswers = {
  goal: '',
  sector: 'manufacturing',
  scale: '',
  integrations: [],
  platformPreference: '',
  timeline: '',
};

const VALID_GOALS = new Set<string>(GOAL_OPTIONS.map((o) => o.id));
const VALID_SECTORS = new Set<string>(SECTOR_OPTIONS.map((o) => o.id));
const VALID_SCALES = new Set<string>(SCALE_OPTIONS.map((o) => o.id));
const VALID_PLATFORMS = new Set<string>(PLATFORM_OPTIONS.map((o) => o.id));
const VALID_TIMELINES = new Set<string>(TIMELINE_OPTIONS.map((o) => o.id));
const VALID_INTEGRATIONS = new Set<string>(INTEGRATION_OPTIONS.map((o) => o.id));

export function parseEstimatorSeed(search: string): Partial<ScopeEstimatorAnswers> {
  const params = new URLSearchParams(search);
  const seed: Partial<ScopeEstimatorAnswers> = {};

  const goalParam = params.get('goal')?.trim();
  if (goalParam && VALID_GOALS.has(goalParam)) {
    seed.goal = goalParam as EstimatorGoalId;
  }

  const sectorParam = params.get('sector')?.trim();
  if (sectorParam && VALID_SECTORS.has(sectorParam)) {
    seed.sector = sectorParam;
  }

  const scaleParam = params.get('scale')?.trim();
  if (scaleParam && VALID_SCALES.has(scaleParam)) {
    seed.scale = scaleParam as EstimatorScaleId;
  }

  const platformParam = params.get('platform')?.trim();
  if (platformParam && VALID_PLATFORMS.has(platformParam)) {
    seed.platformPreference = platformParam as EstimatorPlatformId;
  }

  const timelineParam = params.get('timeline')?.trim();
  if (timelineParam && VALID_TIMELINES.has(timelineParam)) {
    seed.timeline = timelineParam as EstimatorTimelineId;
  }

  const integrationsParam = params.get('integrations')?.trim();
  if (integrationsParam) {
    const parsedIntegrations = integrationsParam
      .split(',')
      .map((item) => item.trim())
      .filter((item): item is EstimatorIntegrationId => VALID_INTEGRATIONS.has(item));
    if (parsedIntegrations.length > 0) {
      seed.integrations = Array.from(new Set(parsedIntegrations));
    }
  }

  const blueprintParam = params.get('blueprint')?.trim();
  if (blueprintParam === 'bespoke-manufacturing-erp') {
    seed.goal = seed.goal || 'enterprise-erp';
    seed.sector = seed.sector || 'manufacturing';
    seed.platformPreference = seed.platformPreference || 'custom-built';
  } else if (blueprintParam === 'crm-to-odoo-sync-architecture') {
    seed.goal = seed.goal || 'system-integration';
    seed.integrations = seed.integrations || ['crm'];
    seed.platformPreference = seed.platformPreference || 'odoo-erp';
  } else if (blueprintParam === 'ecommerce-erp-inventory-sync') {
    seed.goal = seed.goal || 'system-integration';
    seed.sector = seed.sector || 'retail-ecommerce';
    seed.integrations = seed.integrations || ['ecommerce', 'payments'];
    seed.platformPreference = seed.platformPreference || 'hybrid';
  } else if (blueprintParam === 'logistics-pod-automation') {
    seed.goal = seed.goal || 'system-integration';
    seed.sector = seed.sector || 'logistics';
    seed.integrations = seed.integrations || ['logistics'];
    seed.platformPreference = seed.platformPreference || 'hybrid';
  } else if (blueprintParam === 'multi-tier-approval-governance') {
    seed.goal = seed.goal || 'modernization';
    seed.sector = seed.sector || 'professional-services';
    seed.platformPreference = seed.platformPreference || 'odoo-erp';
  } else if (blueprintParam === 'analytical-bi-pipeline') {
    seed.goal = seed.goal || 'modernization';
    seed.integrations = seed.integrations || ['accounting-bi'];
    seed.platformPreference = seed.platformPreference || 'custom-built';
  }

  return seed;
}

export function hasCompleteSharedResult(search: string): boolean {
  const params = new URLSearchParams(search);
  if (params.get('view') !== 'result') return false;
  const seed = parseEstimatorSeed(search);
  return Boolean(seed.goal && seed.scale && seed.platformPreference && seed.timeline);
}

export function serializeEstimatorShareUrl(
  answers: ScopeEstimatorAnswers,
  origin: string = 'https://karnexus.com'
): string {
  const params = new URLSearchParams();
  if (answers.goal) params.set('goal', answers.goal);
  if (answers.sector) params.set('sector', answers.sector);
  if (answers.scale) params.set('scale', answers.scale);
  if (answers.platformPreference) params.set('platform', answers.platformPreference);
  if (answers.timeline) params.set('timeline', answers.timeline);
  if (answers.integrations.length > 0) {
    params.set('integrations', answers.integrations.join(','));
  }
  params.set('view', 'result');
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}/scope-estimator?${params.toString()}`;
}

export function computeScopeEstimate(answers: ScopeEstimatorAnswers): ScopeEstimateResult {
  const goal = answers.goal || 'enterprise-erp';
  const scale = answers.scale || 'multi-team';
  const platform = answers.platformPreference || 'recommend';
  const timeline = answers.timeline || '1-3-months';
  const integrationCount = answers.integrations.length;

  // Determine effective architecture track
  let resolvedPlatform: 'custom-built' | 'odoo-erp' | 'hybrid' = 'custom-built';
  if (platform === 'recommend') {
    if (goal === 'odoo-project') {
      resolvedPlatform = 'odoo-erp';
    } else if (goal === 'system-integration' || integrationCount >= 3) {
      resolvedPlatform = 'hybrid';
    } else if (
      goal === 'enterprise-erp' &&
      (answers.sector === 'distribution' || answers.sector === 'manufacturing') &&
      scale !== 'enterprise'
    ) {
      resolvedPlatform = 'hybrid';
    } else {
      resolvedPlatform = 'custom-built';
    }
  } else {
    resolvedPlatform = platform;
  }

  // Base duration calculation in weeks (honest, realistic ranges)
  let minWeeks = 6;
  let maxWeeks = 10;

  if (goal === 'enterprise-erp') {
    minWeeks = 10;
    maxWeeks = 16;
  } else if (goal === 'custom-web-saas') {
    minWeeks = 8;
    maxWeeks = 12;
  } else if (goal === 'system-integration') {
    minWeeks = 4;
    maxWeeks = 8;
  } else if (goal === 'odoo-project') {
    minWeeks = 6;
    maxWeeks = 12;
  } else if (goal === 'modernization') {
    minWeeks = 8;
    maxWeeks = 14;
  } else if (goal === 'dedicated-team') {
    minWeeks = 4;
    maxWeeks = 6;
  }

  if (scale === 'multi-team') {
    minWeeks += 2;
    maxWeeks += 4;
  } else if (scale === 'enterprise') {
    minWeeks += 4;
    maxWeeks += 8;
  }

  if (integrationCount >= 2 && goal !== 'dedicated-team') {
    minWeeks += Math.min(integrationCount, 4);
    maxWeeks += Math.min(integrationCount * 2, 6);
  }

  const indicativeDuration =
    goal === 'dedicated-team'
      ? '2–3 weeks onboarding, then ongoing monthly engineering sprints'
      : `${minWeeks}–${maxWeeks} weeks across 3 phased milestones`;

  // Recommended Track & Service Mapping
  const trackMap: Record<
    EstimatorGoalId,
    {
      title: string;
      summary: string;
      category: string;
      servicePath: string;
      serviceLabel: string;
      blueprintId: string;
      insightSlug: string;
    }
  > = {
    'enterprise-erp': {
      title:
        resolvedPlatform === 'odoo-erp'
          ? 'Modular Odoo ERP Implementation & Custom Workflows'
          : resolvedPlatform === 'hybrid'
            ? 'Hybrid ERP Core (Odoo Back-Office + Decoupled FastAPI Services)'
            : 'Custom Modular Enterprise ERP Architecture',
      summary:
        'A domain-driven operational backbone engineered around your actual inventory, approval, and financial workflows without forcing spreadsheet workarounds.',
      category: 'Enterprise Software / ERP',
      servicePath: '/services/enterprise-software-development',
      serviceLabel: 'Enterprise Software & ERP',
      blueprintId: 'bespoke-manufacturing-erp',
      insightSlug: 'when-to-build-a-custom-erp',
    },
    'custom-web-saas': {
      title: 'Custom Web Application & Multi-Tenant SaaS Architecture',
      summary:
        'Clean API-first Python backend paired with a fast React/TypeScript interface, role-based access control, and portable Docker cloud deployment.',
      category: 'Web Application / SaaS',
      servicePath: '/services/custom-software-development',
      serviceLabel: 'Custom Software Development',
      blueprintId: 'bespoke-manufacturing-erp',
      insightSlug: 'how-to-plan-a-custom-saas-product',
    },
    'system-integration': {
      title: 'Resilient Event-Driven System & API Integration Gateway',
      summary:
        'Decoupled middleware with idempotent webhook receivers, external-ID duplicate prevention, retry queues, and live reconciliation diagnostics.',
      category: 'System Integration',
      servicePath: '/services/system-integration',
      serviceLabel: 'System Integration Engineering',
      blueprintId: answers.integrations.includes('logistics')
        ? 'logistics-pod-automation'
        : answers.integrations.includes('ecommerce')
          ? 'ecommerce-erp-inventory-sync'
          : 'crm-to-odoo-sync-architecture',
      insightSlug: 'how-to-integrate-crm-and-erp-systems',
    },
    'odoo-project': {
      title: 'Upgrade-Safe Odoo 17/18 Engineering & Connector Rollout',
      summary:
        'Clean Odoo module inheritance, staging migration dry-runs, and isolated API connectors designed to keep future Odoo upgrades painless.',
      category: 'Odoo Development',
      servicePath: '/services/odoo-development',
      serviceLabel: 'Odoo Development Services',
      blueprintId: 'crm-to-odoo-sync-architecture',
      insightSlug: 'odoo-integration-architecture-best-practices',
    },
    modernization: {
      title: 'Phased Legacy Modernization & Workflow Automation',
      summary:
        'Incremental strangler-pattern migration replacing brittle manual processes with containerized Python services, CI/CD, and analytical read replicas.',
      category: 'Business Automation',
      servicePath: '/services/application-modernization',
      serviceLabel: 'Application Modernization',
      blueprintId: 'analytical-bi-pipeline',
      insightSlug: 'planning-application-modernization-project',
    },
    'dedicated-team': {
      title: 'Embedded Dedicated Engineering Pod',
      summary:
        'Senior Python, React, API integration, and Odoo engineers working directly inside your Git repositories, sprint boards, and review standards.',
      category: 'Dedicated Development Team',
      servicePath: '/services/dedicated-development-team',
      serviceLabel: 'Dedicated Development Team',
      blueprintId: 'bespoke-manufacturing-erp',
      insightSlug: 'django-vs-fastapi-for-business-applications',
    },
  };

  const track = trackMap[goal];

  // Platform guidance copy
  let platformGuidanceTitle = 'Custom-Built Architecture (Full Source-Code Ownership)';
  let platformGuidanceBody =
    'A clean Python (FastAPI or Django), PostgreSQL, and React/TypeScript architecture fits best when proprietary workflows or large operational user counts make recurring per-seat commercial ERP fees restrictive.';

  if (resolvedPlatform === 'odoo-erp') {
    platformGuidanceTitle = 'Odoo ERP Core with Upgrade-Safe Custom Addons';
    platformGuidanceBody =
      'Odoo accelerates standard accounting, inventory, and sales out of the box. Karnexus keeps core files untouched and isolates custom logic into documented modules so annual upgrades stay predictable.';
  } else if (resolvedPlatform === 'hybrid') {
    platformGuidanceTitle = 'Hybrid Architecture (ERP Back-Office + Decoupled FastAPI Layer)';
    platformGuidanceBody =
      'Run accounting, warehouse, and standard back-office operations in Odoo while isolating high-volume webhooks, storefront syncs, or custom customer portals inside a lightweight FastAPI + Redis middleware tier.';
  }

  // Team Composition
  const teamComposition: string[] =
    goal === 'dedicated-team'
      ? [
          '1 Lead Backend / Architecture Engineer (Python / FastAPI / Odoo)',
          scale === 'focused'
            ? '1 Full-Stack Application Engineer (React / TypeScript)'
            : '2 Full-Stack & Integration Engineers',
          'Weekly sprint demos, PR reviews & CI/CD governance',
        ]
      : [
          '1 Solution Architect / Tech Lead',
          scale === 'enterprise'
            ? '2–3 Backend & ERP Engineers'
            : '1–2 Backend / ERP Engineers',
          goal === 'system-integration'
            ? '1 Integration & QA Automation Engineer'
            : '1 Frontend / Portal Engineer + QA Verification',
          'DevOps & Docker Deployment Engineering',
        ];

  // Recommended Stack
  const stackSet = new Set<string>(['Python', 'PostgreSQL', 'Docker']);
  if (resolvedPlatform === 'odoo-erp' || resolvedPlatform === 'hybrid') {
    stackSet.add('Odoo 17 / 18');
  }
  if (goal === 'system-integration' || resolvedPlatform === 'hybrid' || integrationCount > 0) {
    stackSet.add('FastAPI');
    stackSet.add('Redis & Async Queues');
  }
  if (goal === 'custom-web-saas' || goal === 'enterprise-erp' || goal === 'modernization') {
    stackSet.add('React / TypeScript');
  }
  if (answers.integrations.includes('accounting-bi')) {
    stackSet.add('Read-Replica BI Views');
  }

  // Phased Delivery Roadmap
  const phases: DeliveryPhase[] =
    goal === 'dedicated-team'
      ? [
          {
            phase: 'Phase 01',
            title: 'Repository Onboarding & Technical Alignment',
            duration: 'Weeks 1–2',
            deliverables: [
              'Codebase audit, local Docker environment parity & branch standards',
              'Sprint cadence setup in Jira, Linear, or GitHub Projects',
            ],
          },
          {
            phase: 'Phase 02',
            title: 'Core Feature & Integration Sprints',
            duration: 'Ongoing 2-Week Sprints',
            deliverables: [
              'Production PRs with automated tests and architectural documentation',
              'Weekly engineering demos and transparent velocity tracking',
            ],
          },
          {
            phase: 'Phase 03',
            title: 'Release Hardening & Scale Support',
            duration: 'Continuous',
            deliverables: [
              'Performance profiling, CI/CD automation, and production observability',
              '100% client IP ownership with seamless internal team handoff',
            ],
          },
        ]
      : [
          {
            phase: 'Phase 01',
            title: 'Architecture Blueprint & Domain Discovery',
            duration: 'Weeks 1–2',
            deliverables: [
              'Normalized relational data model, workflow states & API contracts',
              'Confirmed phased backlog, risk register & staging deployment plan',
            ],
          },
          {
            phase: 'Phase 02',
            title: 'Core System Build & Iterative Sprint Demos',
            duration: `Weeks 3–${Math.max(5, Math.round(minWeeks * 0.7))}`,
            deliverables: [
              'Core business modules, role permissions, and audit logging',
              'Bi-weekly staging releases for stakeholder validation',
            ],
          },
          {
            phase: 'Phase 03',
            title: 'External Integrations, UAT & Production Cutover',
            duration: `Final ${integrationCount >= 2 ? '3–4' : '2–3'} Weeks`,
            deliverables: [
              integrationCount > 0
                ? 'Idempotent API/webhook connectors, retry queues & reconciliation checks'
                : 'End-to-end automated testing, data migration dry-run & team training',
              'Zero-downtime Docker deployment, monitoring & post-launch handover',
            ],
          },
        ];

  // Map timeline to EnquiryForm dropdown options
  const enquiryTimelineMap: Record<EstimatorTimelineId, string> = {
    immediate: 'Immediate (Within 1 month)',
    '1-3-months': '1 - 3 months',
    '3-6-months': '3 - 6 months',
    exploratory: 'Flexible / Exploratory',
  };

  const goalLabel = GOAL_OPTIONS.find((g) => g.id === goal)?.label || goal;
  const sectorLabel = SECTOR_OPTIONS.find((s) => s.id === answers.sector)?.label || answers.sector;
  const scaleLabel = SCALE_OPTIONS.find((s) => s.id === scale)?.label || scale;
  const platformLabel = PLATFORM_OPTIONS.find((p) => p.id === platform)?.label || platform;
  const timelineLabel = TIMELINE_OPTIONS.find((t) => t.id === timeline)?.label || timeline;
  const integrationLabels = answers.integrations
    .map((id) => INTEGRATION_OPTIONS.find((o) => o.id === id)?.label || id)
    .join(', ');

  const briefSummaryText = [
    `[Karnexus Scope Estimator Summary]`,
    `Primary Initiative: ${goalLabel}`,
    `Industry Sector: ${sectorLabel}`,
    `Operational Scale: ${scaleLabel}`,
    `Platform Preference: ${platformLabel}`,
    `Integrations Needed: ${integrationLabels || 'None selected yet'}`,
    `Target Timeline: ${timelineLabel}`,
    `Recommended Track: ${track.title}`,
    `Indicative Delivery Window: ${indicativeDuration}`,
    ``,
    `Additional operational context or goals:`,
  ].join('\n');

  return {
    recommendedTrack: track.title,
    trackSummary: track.summary,
    platformGuidanceTitle,
    platformGuidanceBody,
    indicativeDuration,
    teamComposition,
    recommendedStack: Array.from(stackSet),
    phases,
    enquiryCategory: track.category,
    enquiryTimelineValue: enquiryTimelineMap[timeline],
    recommendedServicePath: track.servicePath,
    recommendedServiceLabel: track.serviceLabel,
    recommendedBlueprintId: track.blueprintId,
    recommendedInsightSlug: track.insightSlug,
    briefSummaryText,
  };
}

export function saveScopeBrief(result: ScopeEstimateResult): void {
  try {
    const payload: StoredScopeBrief = {
      createdAt: new Date().toISOString(),
      recommendedTrack: result.recommendedTrack.slice(0, 160),
      indicativeDuration: result.indicativeDuration.slice(0, 120),
      enquiryCategory: result.enquiryCategory.slice(0, 80),
      enquiryTimelineValue: result.enquiryTimelineValue.slice(0, 80),
      summaryText: result.briefSummaryText.slice(0, 2000),
    };
    window.sessionStorage.setItem(SCOPE_BRIEF_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Session storage unavailable (e.g., restricted sandbox); URL query fallback still works
  }
}

export function loadScopeBrief(): StoredScopeBrief | null {
  try {
    const raw = window.sessionStorage.getItem(SCOPE_BRIEF_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredScopeBrief>;
    if (
      typeof parsed.recommendedTrack !== 'string' ||
      typeof parsed.summaryText !== 'string' ||
      typeof parsed.enquiryCategory !== 'string'
    ) {
      return null;
    }
    return {
      createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : '',
      recommendedTrack: parsed.recommendedTrack.slice(0, 160),
      indicativeDuration:
        typeof parsed.indicativeDuration === 'string' ? parsed.indicativeDuration.slice(0, 120) : '',
      enquiryCategory: parsed.enquiryCategory.slice(0, 80),
      enquiryTimelineValue:
        typeof parsed.enquiryTimelineValue === 'string'
          ? parsed.enquiryTimelineValue.slice(0, 80)
          : '',
      summaryText: parsed.summaryText.slice(0, 2000),
    };
  } catch {
    return null;
  }
}

export function clearScopeBrief(): void {
  try {
    window.sessionStorage.removeItem(SCOPE_BRIEF_STORAGE_KEY);
  } catch {
    // Ignore storage cleanup errors
  }
}
