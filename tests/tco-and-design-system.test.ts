import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  calculateErpTco,
  clampTcoUsers,
  DEFAULT_TCO_INPUT,
  formatUsd,
} from '../src/config/erpTcoCalculator';
import { resolveRouteSeo } from '../src/config/seo';

describe('3-Year ERP TCO & Hosting Calculator engine', () => {
  it('clamps active users cleanly within safe planning bounds (10–500)', () => {
    expect(clampTcoUsers(2)).toBe(10);
    expect(clampTcoUsers(-50)).toBe(10);
    expect(clampTcoUsers(9999)).toBe(500);
    expect(clampTcoUsers(Number.NaN)).toBe(DEFAULT_TCO_INPUT.initialUsers);
    expect(clampTcoUsers(75.4)).toBe(75);
  });

  it('computes compounding user growth and exact 3-year totals for the baseline scenario', () => {
    const res = calculateErpTco(DEFAULT_TCO_INPUT);
    expect(res.options).toHaveLength(3);
    expect(res.year3Users).toBe(Math.round(60 * 1.15 * 1.15));

    for (const opt of res.options) {
      const sumYears = opt.yearly.reduce((acc, y) => acc + y.totalUsd, 0);
      expect(opt.threeYearTotalUsd).toBe(sumYears);
      expect(opt.threeYearLicenseUsd + opt.threeYearEngineeringUsd + opt.threeYearHostingUsd).toBe(
        opt.threeYearTotalUsd
      );
      expect(opt.licenseSharePct + opt.engineeringSharePct + opt.hostingSharePct).toBe(100);
    }

    const community = res.options.find((o) => o.id === 'odoo-community')!;
    const enterprise = res.options.find((o) => o.id === 'odoo-enterprise')!;
    const custom = res.options.find((o) => o.id === 'custom-erp')!;

    expect(community.threeYearLicenseUsd).toBe(0);
    expect(custom.threeYearLicenseUsd).toBe(0);
    expect(enterprise.threeYearLicenseUsd).toBeGreaterThan(0);
    expect(enterprise.threeYearTotalUsd).toBeGreaterThan(custom.threeYearTotalUsd);
    expect(res.enterpriseVsCustomDeltaUsd).toBe(
      enterprise.threeYearTotalUsd - custom.threeYearTotalUsd
    );
  });

  it('recommends Custom Modular ERP for larger teams with proprietary workflows', () => {
    const res = calculateErpTco({
      initialUsers: 120,
      annualGrowthPct: 30,
      complexity: 'proprietary',
      hostingMode: 'self-hosted',
      enterpriseLicenseUsdPerUserMo: 38,
    });

    expect(res.recommendedId).toBe('custom-erp');
    expect(res.enquiryCategory).toBe('Enterprise Software / ERP');
    expect(res.enterpriseVsCustomDeltaUsd).toBeGreaterThan(100000);
    expect(res.summaryText).toContain('[Karnexus 3-Year ERP TCO Model]');
    expect(res.summaryText).toContain('Custom Modular ERP');
  });

  it('recommends Odoo Enterprise for small standard-workflow teams preferring managed SaaS/Odoo.sh', () => {
    const res = calculateErpTco({
      initialUsers: 20,
      annualGrowthPct: 0,
      complexity: 'standard',
      hostingMode: 'managed',
      enterpriseLicenseUsdPerUserMo: 25,
    });

    expect(res.recommendedId).toBe('odoo-enterprise');
    expect(res.lowestCostId).toBe('odoo-community');
    expect(res.enquiryCategory).toBe('Odoo Development');
  });

  it('scales Odoo Enterprise licensing strictly with editable monthly seat rate and hosting mode', () => {
    const lowRate = calculateErpTco({
      ...DEFAULT_TCO_INPUT,
      enterpriseLicenseUsdPerUserMo: 25,
      hostingMode: 'self-hosted',
    });
    const highRate = calculateErpTco({
      ...DEFAULT_TCO_INPUT,
      enterpriseLicenseUsdPerUserMo: 38,
      hostingMode: 'managed',
    });

    const lowEnt = lowRate.options.find((o) => o.id === 'odoo-enterprise')!;
    const highEnt = highRate.options.find((o) => o.id === 'odoo-enterprise')!;

    expect(highEnt.threeYearLicenseUsd).toBeGreaterThan(lowEnt.threeYearLicenseUsd);
    expect(highEnt.threeYearHostingUsd).toBeGreaterThan(lowEnt.threeYearHostingUsd);
  });

  it('formats positive and negative USD values deterministically', () => {
    expect(formatUsd(0)).toBe('$0');
    expect(formatUsd(42500)).toBe('$42,500');
    expect(formatUsd(-1200)).toBe('-$1,200');
  });
});

describe('Phase 7 SEO & Design-System Regression Guardrails', () => {
  it('emits centralized FAQPage JSON-LD for /odoo-faqs in resolveRouteSeo', () => {
    const seo = resolveRouteSeo('/odoo-faqs');
    expect(seo.isKnownRoute).toBe(true);
    const graph = (seo.jsonLd['@graph'] as Array<Record<string, unknown>>) || [];
    const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
    expect(faqNode).toBeDefined();
    expect(Array.isArray(faqNode?.mainEntity)).toBe(true);
    expect((faqNode?.mainEntity as unknown[]).length).toBeGreaterThan(10);
  });

  it('ensures zero legacy indigo- or purple- utility classes remain across src/pages and src/components', () => {
    const dirs = ['src/pages', 'src/components'];
    const violations: string[] = [];
    const bannedPattern = /\b(?:bg|text|border|ring|from|to|via)-(?:indigo|purple)-\d{2,3}\b/g;
    let totalChecked = 0;

    for (const relDir of dirs) {
      const absDir = path.resolve(process.cwd(), relDir);
      const files = fs.readdirSync(absDir).filter((file) => file.endsWith('.tsx'));
      totalChecked += files.length;

      for (const file of files) {
        const content = fs.readFileSync(path.join(absDir, file), 'utf8');
        const matches = content.match(bannedPattern);
        if (matches && matches.length > 0) {
          violations.push(`${relDir}/${file}: ${[...new Set(matches)].join(', ')}`);
        }
      }
    }

    expect(totalChecked).toBeGreaterThanOrEqual(30);
    expect(violations).toEqual([]);
  });

  it('ensures every component in src/components is actively referenced in src/', () => {
    const componentsDir = path.resolve(process.cwd(), 'src/components');
    const componentFiles = fs
      .readdirSync(componentsDir)
      .filter((file) => file.endsWith('.tsx'));

    const collectTsFiles = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      const results: string[] = [];
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          results.push(...collectTsFiles(full));
        } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
          results.push(full);
        }
      }
      return results;
    };

    const allSrcFiles = collectTsFiles(path.resolve(process.cwd(), 'src'));
    const orphaned: string[] = [];

    for (const file of componentFiles) {
      const componentName = file.replace(/\.tsx$/, '');
      const selfPath = path.join(componentsDir, file);
      const isImported = allSrcFiles.some((srcPath) => {
        if (srcPath === selfPath) return false;
        const content = fs.readFileSync(srcPath, 'utf8');
        return content.includes(componentName);
      });
      if (!isImported) {
        orphaned.push(file);
      }
    }

    expect(orphaned).toEqual([]);
  });
});
