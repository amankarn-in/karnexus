/**
 * Pure, deterministic 3-Year ERP Total Cost of Ownership (TCO) & Hosting Calculator engine.
 * Compares Odoo Community (Self-Hosted Docker), Odoo Enterprise (Per-User Licensing),
 * and Custom-Built Modular ERP ($0 Per-Seat Tax).
 *
 * All monetary figures are directional USD planning benchmarks, not fixed vendor quotes.
 * Kept free of React imports so it can be unit-tested directly in Vitest.
 */

export type TcoGrowthRate = 0 | 15 | 30 | 50;
export type TcoComplexity = 'standard' | 'moderate' | 'proprietary';
export type TcoHostingMode = 'self-hosted' | 'managed';
export type TcoEnterpriseRate = 25 | 32 | 38;
export type TcoOptionId = 'odoo-community' | 'odoo-enterprise' | 'custom-erp';

export interface TcoInput {
  initialUsers: number;
  annualGrowthPct: TcoGrowthRate;
  complexity: TcoComplexity;
  hostingMode: TcoHostingMode;
  enterpriseLicenseUsdPerUserMo: TcoEnterpriseRate;
}

export interface TcoYearCost {
  year: 1 | 2 | 3;
  users: number;
  licenseUsd: number;
  engineeringUsd: number;
  hostingUsd: number;
  totalUsd: number;
}

export interface TcoOptionBreakdown {
  id: TcoOptionId;
  label: string;
  subtitle: string;
  seatTaxFree: boolean;
  yearly: [TcoYearCost, TcoYearCost, TcoYearCost];
  threeYearLicenseUsd: number;
  threeYearEngineeringUsd: number;
  threeYearHostingUsd: number;
  threeYearTotalUsd: number;
  licenseSharePct: number;
  engineeringSharePct: number;
  hostingSharePct: number;
  keyStrength: string;
  keyTradeoff: string;
}

export interface TcoCalculationResult {
  input: TcoInput;
  year3Users: number;
  options: [TcoOptionBreakdown, TcoOptionBreakdown, TcoOptionBreakdown];
  lowestCostId: TcoOptionId;
  recommendedId: TcoOptionId;
  recommendedLabel: string;
  enquiryCategory: string;
  enterpriseVsCustomDeltaUsd: number;
  enterpriseVsCommunityDeltaUsd: number;
  breakEvenNote: string;
  summaryText: string;
}

export interface StoredTcoBrief {
  recommendedId: TcoOptionId;
  recommendedLabel: string;
  enquiryCategory: string;
  initialUsers: number;
  year3Users: number;
  threeYearRecommendedUsd: number;
  summaryText: string;
  createdAt: string;
}

export const TCO_BRIEF_STORAGE_KEY = 'knx_tco_brief_v1';

export const DEFAULT_TCO_INPUT: TcoInput = {
  initialUsers: 60,
  annualGrowthPct: 15,
  complexity: 'moderate',
  hostingMode: 'self-hosted',
  enterpriseLicenseUsdPerUserMo: 32,
};

export const TCO_USER_PRESETS = [25, 60, 120, 250] as const;

export const TCO_GROWTH_OPTIONS: ReadonlyArray<{ value: TcoGrowthRate; label: string }> = [
  { value: 0, label: '0% (Flat)' },
  { value: 15, label: '+15% / yr' },
  { value: 30, label: '+30% / yr' },
  { value: 50, label: '+50% / yr' },
];

export const TCO_COMPLEXITY_OPTIONS: ReadonlyArray<{
  value: TcoComplexity;
  label: string;
  hint: string;
}> = [
  {
    value: 'standard',
    label: 'Standard Workflows',
    hint: 'Core invoicing, inventory, CRM & minor templates',
  },
  {
    value: 'moderate',
    label: 'Moderate Customizations',
    hint: 'Custom approval chains, API connectors & custom reports',
  },
  {
    value: 'proprietary',
    label: 'Proprietary / Heavy Logic',
    hint: 'Bespoke pricing, portals, multi-warehouse or custom UI',
  },
];

export const TCO_HOSTING_OPTIONS: ReadonlyArray<{
  value: TcoHostingMode;
  label: string;
  hint: string;
}> = [
  {
    value: 'self-hosted',
    label: 'Self-Hosted Docker VPS',
    hint: 'Dedicated cloud server (AWS / Hetzner / DigitalOcean)',
  },
  {
    value: 'managed',
    label: 'Managed Cloud / Odoo.sh',
    hint: 'Managed platform with automated staging & SLA ops',
  },
];

export const TCO_ENTERPRISE_RATES: ReadonlyArray<{
  value: TcoEnterpriseRate;
  label: string;
  regionHint: string;
}> = [
  { value: 25, label: '$25 / user / mo', regionHint: 'Lower regional tier' },
  { value: 32, label: '$32 / user / mo', regionHint: 'Mid-market benchmark' },
  { value: 38, label: '$38 / user / mo', regionHint: 'North America / EU tier' },
];

export function clampTcoUsers(raw: number): number {
  if (!Number.isFinite(raw)) return DEFAULT_TCO_INPUT.initialUsers;
  return Math.min(500, Math.max(10, Math.round(raw)));
}

export function formatUsd(amount: number): string {
  const safe = Math.round(Number.isFinite(amount) ? amount : 0);
  const abs = Math.abs(safe).toLocaleString('en-US');
  return safe < 0 ? `-$${abs}` : `$${abs}`;
}

function buildOptionBreakdown(
  meta: {
    id: TcoOptionId;
    label: string;
    subtitle: string;
    seatTaxFree: boolean;
    keyStrength: string;
    keyTradeoff: string;
  },
  yearly: [TcoYearCost, TcoYearCost, TcoYearCost]
): TcoOptionBreakdown {
  const threeYearLicenseUsd = yearly.reduce((sum, y) => sum + y.licenseUsd, 0);
  const threeYearEngineeringUsd = yearly.reduce((sum, y) => sum + y.engineeringUsd, 0);
  const threeYearHostingUsd = yearly.reduce((sum, y) => sum + y.hostingUsd, 0);
  const threeYearTotalUsd = yearly.reduce((sum, y) => sum + y.totalUsd, 0);

  const safeTotal = Math.max(1, threeYearTotalUsd);
  const licenseSharePct = Math.round((threeYearLicenseUsd / safeTotal) * 100);
  const hostingSharePct = Math.round((threeYearHostingUsd / safeTotal) * 100);
  const engineeringSharePct = Math.max(0, 100 - licenseSharePct - hostingSharePct);

  return {
    ...meta,
    yearly,
    threeYearLicenseUsd,
    threeYearEngineeringUsd,
    threeYearHostingUsd,
    threeYearTotalUsd,
    licenseSharePct,
    engineeringSharePct,
    hostingSharePct,
  };
}

export function calculateErpTco(rawInput: TcoInput): TcoCalculationResult {
  const initialUsers = clampTcoUsers(rawInput.initialUsers);
  const input: TcoInput = {
    ...rawInput,
    initialUsers,
  };

  const growthFactor = 1 + input.annualGrowthPct / 100;
  const usersByYear: [number, number, number] = [
    initialUsers,
    Math.max(initialUsers, Math.round(initialUsers * growthFactor)),
    Math.max(initialUsers, Math.round(initialUsers * growthFactor * growthFactor)),
  ];

  // Small onboarding scale factor for larger organizations (>80 initial seats)
  const onboardingScale = initialUsers > 80 ? 1 + Math.min(0.35, (initialUsers - 80) / 600) : 1;

  // 1. Odoo Community (Self-Hosted / Managed Docker, $0 license)
  const communityY1EngBase: Record<TcoComplexity, number> = {
    standard: 12000,
    moderate: 24000,
    proprietary: 42000,
  };
  const communityY1Eng = Math.round(communityY1EngBase[input.complexity] * onboardingScale);
  const communityAnnualMaint = Math.round(communityY1Eng * 0.18);

  const communityYearly = usersByYear.map((users, idx): TcoYearCost => {
    const year = (idx + 1) as 1 | 2 | 3;
    const licenseUsd = 0;
    const engineeringUsd = year === 1 ? communityY1Eng : communityAnnualMaint;
    const hostingUsd =
      input.hostingMode === 'self-hosted'
        ? Math.round(1800 + users * 14)
        : Math.round(3600 + users * 22);
    return {
      year,
      users,
      licenseUsd,
      engineeringUsd,
      hostingUsd,
      totalUsd: licenseUsd + engineeringUsd + hostingUsd,
    };
  }) as [TcoYearCost, TcoYearCost, TcoYearCost];

  const communityOption = buildOptionBreakdown(
    {
      id: 'odoo-community',
      label: 'Odoo Community',
      subtitle: 'LGPLv3 Open Source · Docker Cloud Deployment',
      seatTaxFree: true,
      keyStrength: 'Zero recurring per-seat fees with full source code and OCA ecosystem access.',
      keyTradeoff: 'Requires OCA or custom modules for advanced accounting and native mobile UX.',
    },
    communityYearly
  );

  // 2. Odoo Enterprise (Commercial Per-User Licensing)
  const enterpriseY1EngBase: Record<TcoComplexity, number> = {
    standard: 9500,
    moderate: 20000,
    proprietary: 38000,
  };
  const enterpriseY1Eng = Math.round(enterpriseY1EngBase[input.complexity] * onboardingScale);
  const enterpriseAnnualMaint = Math.round(enterpriseY1Eng * 0.16);

  const enterpriseYearly = usersByYear.map((users, idx): TcoYearCost => {
    const year = (idx + 1) as 1 | 2 | 3;
    const licenseUsd = Math.round(users * input.enterpriseLicenseUsdPerUserMo * 12);
    const engineeringUsd = year === 1 ? enterpriseY1Eng : enterpriseAnnualMaint;
    const hostingUsd =
      input.hostingMode === 'managed'
        ? Math.round(3200 + users * 28)
        : Math.round(1800 + users * 14);
    return {
      year,
      users,
      licenseUsd,
      engineeringUsd,
      hostingUsd,
      totalUsd: licenseUsd + engineeringUsd + hostingUsd,
    };
  }) as [TcoYearCost, TcoYearCost, TcoYearCost];

  const enterpriseOption = buildOptionBreakdown(
    {
      id: 'odoo-enterprise',
      label: 'Odoo Enterprise',
      subtitle: `Commercial Subscription · $${input.enterpriseLicenseUsdPerUserMo}/user/mo benchmark`,
      seatTaxFree: false,
      keyStrength: 'Native Enterprise accounting, Studio, barcode workflows, and official mobile apps.',
      keyTradeoff: 'Per-user annual licensing compounds sharply as operational headcount grows.',
    },
    enterpriseYearly
  );

  // 3. Custom Modular ERP (100% Owned IP, $0 Per-Seat Tax)
  const customY1EngBase: Record<TcoComplexity, number> = {
    standard: 36000,
    moderate: 54000,
    proprietary: 78000,
  };
  const customY1Eng = Math.round(customY1EngBase[input.complexity] * onboardingScale);
  const customAnnualMaint = Math.round(customY1Eng * 0.14);

  const customYearly = usersByYear.map((users, idx): TcoYearCost => {
    const year = (idx + 1) as 1 | 2 | 3;
    const licenseUsd = 0;
    const engineeringUsd = year === 1 ? customY1Eng : customAnnualMaint;
    const hostingUsd =
      input.hostingMode === 'self-hosted'
        ? Math.round(1600 + users * 10)
        : Math.round(3400 + users * 16);
    return {
      year,
      users,
      licenseUsd,
      engineeringUsd,
      hostingUsd,
      totalUsd: licenseUsd + engineeringUsd + hostingUsd,
    };
  }) as [TcoYearCost, TcoYearCost, TcoYearCost];

  const customOption = buildOptionBreakdown(
    {
      id: 'custom-erp',
      label: 'Custom Modular ERP',
      subtitle: 'Python / FastAPI + React · 100% Code Ownership',
      seatTaxFree: true,
      keyStrength: 'Exact workflow fit, fast bespoke UI ergonomics, and $0 per-user licensing at any scale.',
      keyTradeoff: 'Higher Year 1 build investment compared to deploying standard ERP modules.',
    },
    customYearly
  );

  const options: [TcoOptionBreakdown, TcoOptionBreakdown, TcoOptionBreakdown] = [
    communityOption,
    enterpriseOption,
    customOption,
  ];

  const lowestCostOption = [...options].sort(
    (a, b) => a.threeYearTotalUsd - b.threeYearTotalUsd
  )[0];

  const year3Users = usersByYear[2];
  const avgUsers = (usersByYear[0] + usersByYear[1] + usersByYear[2]) / 3;

  // Architectural recommendation balancing cost + workflow alignment
  let recommendedId: TcoOptionId = 'odoo-community';
  if (
    input.complexity === 'proprietary' &&
    (avgUsers >= 65 || customOption.threeYearTotalUsd <= enterpriseOption.threeYearTotalUsd)
  ) {
    recommendedId = 'custom-erp';
  } else if (
    input.complexity === 'standard' &&
    initialUsers <= 30 &&
    input.hostingMode === 'managed'
  ) {
    recommendedId = 'odoo-enterprise';
  } else if (
    input.complexity === 'proprietary' &&
    initialUsers < 65
  ) {
    recommendedId = 'odoo-community';
  } else {
    recommendedId = 'odoo-community';
  }

  const recommendedOption = options.find((opt) => opt.id === recommendedId) || communityOption;
  const enquiryCategory =
    recommendedId === 'custom-erp' ? 'Enterprise Software / ERP' : 'Odoo Development';

  const enterpriseVsCustomDeltaUsd =
    enterpriseOption.threeYearTotalUsd - customOption.threeYearTotalUsd;
  const enterpriseVsCommunityDeltaUsd =
    enterpriseOption.threeYearTotalUsd - communityOption.threeYearTotalUsd;

  let breakEvenNote: string;
  if (enterpriseVsCustomDeltaUsd > 0) {
    breakEvenNote = `At ${initialUsers} → ${year3Users} users, Odoo Enterprise per-seat licensing reaches ${formatUsd(
      enterpriseOption.threeYearLicenseUsd
    )} over 3 years—making a Custom Modular ERP ${formatUsd(
      enterpriseVsCustomDeltaUsd
    )} less expensive than Enterprise over 36 months with full IP ownership.`;
  } else if (input.complexity === 'standard' && initialUsers <= 30) {
    breakEvenNote = `For a smaller standard-workflow team (${initialUsers} → ${year3Users} users), Odoo Community offers the lowest 3-year cost (${formatUsd(
      communityOption.threeYearTotalUsd
    )}), while Odoo Enterprise remains practical if native Enterprise Accounting and Studio save internal finance hours.`;
  } else {
    breakEvenNote = `Odoo Community avoids ${formatUsd(
      enterpriseOption.threeYearLicenseUsd
    )} in 3-year per-user license fees (${formatUsd(
      enterpriseVsCommunityDeltaUsd
    )} lower total cost than Enterprise), while Custom ERP pays back when proprietary workflows diverge from standard ERP modules.`;
  }

  const complexityLabel =
    TCO_COMPLEXITY_OPTIONS.find((c) => c.value === input.complexity)?.label || input.complexity;
  const hostingLabel =
    TCO_HOSTING_OPTIONS.find((h) => h.value === input.hostingMode)?.label || input.hostingMode;

  const summaryText = [
    '[Karnexus 3-Year ERP TCO Model]',
    `Users: ${initialUsers} initial -> ${year3Users} by Year 3 (+${input.annualGrowthPct}% annual growth)`,
    `Workflow Complexity: ${complexityLabel}`,
    `Hosting Posture: ${hostingLabel}`,
    `Enterprise License Benchmark: $${input.enterpriseLicenseUsdPerUserMo}/user/month`,
    `Indicative 3-Year Totals: Odoo Community ${formatUsd(
      communityOption.threeYearTotalUsd
    )} | Odoo Enterprise ${formatUsd(
      enterpriseOption.threeYearTotalUsd
    )} | Custom ERP ${formatUsd(customOption.threeYearTotalUsd)}`,
    `Suggested Architecture Track: ${recommendedOption.label}`,
    '',
    'Additional operational context or target timeline:',
  ].join('\n');

  return {
    input,
    year3Users,
    options,
    lowestCostId: lowestCostOption.id,
    recommendedId,
    recommendedLabel: recommendedOption.label,
    enquiryCategory,
    enterpriseVsCustomDeltaUsd,
    enterpriseVsCommunityDeltaUsd,
    breakEvenNote,
    summaryText,
  };
}

export function saveTcoBrief(result: TcoCalculationResult): void {
  if (typeof window === 'undefined') return;
  const recommended = result.options.find((opt) => opt.id === result.recommendedId);
  const brief: StoredTcoBrief = {
    recommendedId: result.recommendedId,
    recommendedLabel: result.recommendedLabel,
    enquiryCategory: result.enquiryCategory,
    initialUsers: result.input.initialUsers,
    year3Users: result.year3Users,
    threeYearRecommendedUsd: recommended?.threeYearTotalUsd ?? 0,
    summaryText: result.summaryText,
    createdAt: new Date().toISOString(),
  };
  try {
    window.sessionStorage.setItem(TCO_BRIEF_STORAGE_KEY, JSON.stringify(brief));
  } catch {
    // Ignore restricted storage environments
  }
}

export function loadTcoBrief(): StoredTcoBrief | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(TCO_BRIEF_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredTcoBrief>;
    if (!parsed.summaryText || !parsed.recommendedLabel) return null;
    return parsed as StoredTcoBrief;
  } catch {
    return null;
  }
}

export function clearTcoBrief(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(TCO_BRIEF_STORAGE_KEY);
  } catch {
    // Ignore
  }
}
