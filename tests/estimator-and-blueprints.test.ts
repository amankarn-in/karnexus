import { describe, it, expect } from 'vitest';
import {
  computeScopeEstimate,
  hasCompleteSharedResult,
  parseEstimatorSeed,
  serializeEstimatorShareUrl,
  GOAL_OPTIONS,
  DEFAULT_ESTIMATOR_ANSWERS,
} from '../src/config/scopeEstimator';
import { SOLUTION_BLUEPRINTS } from '../src/config/workAndInsights';
import { KARNEXUS_INDUSTRIES } from '../src/config/industries';
import { KARNEXUS_REGIONS } from '../src/config/regions';
import { resolveRouteSeo } from '../src/config/seo';

describe('Scope Estimator rules engine and URL seeding', () => {
  it('computes valid recommendations, 3 phases, and live internal links for all 6 goals', () => {
    const blueprintIds = new Set(SOLUTION_BLUEPRINTS.map((bp) => bp.id));

    for (const goalOption of GOAL_OPTIONS) {
      const result = computeScopeEstimate({
        ...DEFAULT_ESTIMATOR_ANSWERS,
        goal: goalOption.id,
        sector: 'manufacturing',
        scale: 'multi-team',
        integrations: ['crm', 'payments'],
        platformPreference: 'recommend',
        timeline: '1-3-months',
      });

      expect(result.recommendedTrack.length).toBeGreaterThan(10);
      expect(result.indicativeDuration.length).toBeGreaterThan(10);
      expect(result.phases).toHaveLength(3);
      expect(result.teamComposition.length).toBeGreaterThanOrEqual(3);
      expect(result.recommendedStack.length).toBeGreaterThanOrEqual(3);
      expect(result.briefSummaryText).toContain('[Karnexus Scope Estimator Summary]');
      expect(blueprintIds.has(result.recommendedBlueprintId)).toBe(true);

      // Every recommended service and insight path must resolve to a valid route
      expect(
        resolveRouteSeo(result.recommendedServicePath).isKnownRoute,
        `Invalid service path ${result.recommendedServicePath} for goal ${goalOption.id}`
      ).toBe(true);
      expect(
        resolveRouteSeo(`/insights/${result.recommendedInsightSlug}`).isKnownRoute,
        `Invalid insight slug ${result.recommendedInsightSlug} for goal ${goalOption.id}`
      ).toBe(true);
    }
  });

  it('seeds estimator answers safely from query parameters and ignores unknown values', () => {
    const seeded = parseEstimatorSeed('?goal=system-integration&sector=logistics');
    expect(seeded.goal).toBe('system-integration');
    expect(seeded.sector).toBe('logistics');

    const blueprintSeed = parseEstimatorSeed('?blueprint=ecommerce-erp-inventory-sync');
    expect(blueprintSeed.goal).toBe('system-integration');
    expect(blueprintSeed.sector).toBe('retail-ecommerce');
    expect(blueprintSeed.integrations).toEqual(['ecommerce', 'payments']);

    const invalidSeed = parseEstimatorSeed(
      '?goal=hacked&sector=invalid&blueprint=unknown&scale=huge&platform=bad&integrations=crm,fake'
    );
    expect(invalidSeed).toEqual({ integrations: ['crm'] });
  });

  it('round-trips complete shareable brief URLs into hydrated result views', () => {
    const shareUrl = serializeEstimatorShareUrl(
      {
        goal: 'odoo-project',
        sector: 'distribution',
        scale: 'enterprise',
        integrations: ['payments', 'logistics'],
        platformPreference: 'hybrid',
        timeline: '3-6-months',
      },
      'https://karnexus.com'
    );

    const parsedUrl = new URL(shareUrl);
    expect(parsedUrl.pathname).toBe('/scope-estimator');
    expect(hasCompleteSharedResult(parsedUrl.search)).toBe(true);

    const hydrated = parseEstimatorSeed(parsedUrl.search);
    expect(hydrated).toEqual({
      goal: 'odoo-project',
      sector: 'distribution',
      scale: 'enterprise',
      integrations: ['payments', 'logistics'],
      platformPreference: 'hybrid',
      timeline: '3-6-months',
    });

    // Incomplete or non-result URLs do not jump straight to result view
    expect(hasCompleteSharedResult('?goal=odoo-project&view=result')).toBe(false);
    expect(hasCompleteSharedResult('?goal=odoo-project&scale=focused')).toBe(false);
  });
});

describe('Solution Blueprint interactive topology graph and cross-link integrity', () => {
  it('ensures all 6 blueprints have valid non-dangling topology graphs and valid service links', () => {
    expect(SOLUTION_BLUEPRINTS).toHaveLength(6);

    const seenIds = new Set<string>();
    const seenCodes = new Set<string>();

    for (const bp of SOLUTION_BLUEPRINTS) {
      expect(seenIds.has(bp.id)).toBe(false);
      expect(seenCodes.has(bp.code)).toBe(false);
      seenIds.add(bp.id);
      seenCodes.add(bp.code);

      expect(bp.topology.length).toBeGreaterThanOrEqual(4);
      const nodeIds = new Set(bp.topology.map((n) => n.id));
      expect(nodeIds.size).toBe(bp.topology.length);
      expect(
        nodeIds.has(bp.defaultActiveNodeId),
        `Default node ${bp.defaultActiveNodeId} missing in ${bp.id}`
      ).toBe(true);

      for (const node of bp.topology) {
        for (const targetId of node.connectsTo) {
          expect(
            nodeIds.has(targetId),
            `Dangling topology edge ${node.id} -> ${targetId} in ${bp.id}`
          ).toBe(true);
          expect(targetId).not.toBe(node.id);
        }
      }

      expect(
        resolveRouteSeo(bp.relatedServicePath).isKnownRoute,
        `Invalid blueprint service path ${bp.relatedServicePath}`
      ).toBe(true);
    }
  });

  it('ensures every industry and regional page cross-links only to valid known routes', () => {
    const blueprintIds = new Set(SOLUTION_BLUEPRINTS.map((bp) => bp.id));

    for (const industry of KARNEXUS_INDUSTRIES) {
      expect(
        resolveRouteSeo(industry.recommendedServicePath).isKnownRoute,
        `Broken industry service link ${industry.recommendedServicePath}`
      ).toBe(true);

      expect(industry.recommendedBlueprintIds.length).toBeGreaterThanOrEqual(1);
      for (const bpId of industry.recommendedBlueprintIds) {
        expect(blueprintIds.has(bpId), `Missing blueprint ${bpId} for ${industry.id}`).toBe(true);
      }

      for (const slug of industry.recommendedInsightSlugs) {
        expect(
          resolveRouteSeo(`/insights/${slug}`).isKnownRoute,
          `Broken industry insight link /insights/${slug}`
        ).toBe(true);
      }
    }

    for (const region of KARNEXUS_REGIONS) {
      expect(region.priorityCapabilities.length).toBeGreaterThanOrEqual(3);
      for (const cap of region.priorityCapabilities) {
        expect(
          resolveRouteSeo(cap.href).isKnownRoute,
          `Broken regional capability link ${cap.href} in ${region.slug}`
        ).toBe(true);
      }

      for (const slug of region.recommendedInsightSlugs) {
        expect(
          resolveRouteSeo(`/insights/${slug}`).isKnownRoute,
          `Broken regional insight link /insights/${slug} in ${region.slug}`
        ).toBe(true);
      }

      expect(region.faqs.length).toBeGreaterThanOrEqual(3);
    }
  });
});
