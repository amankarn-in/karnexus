import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { resolveRouteSeo, SITE_ORIGIN, OG_IMAGE_URL } from '../src/config/seo';
import { KARNEXUS_REGIONS } from '../src/config/regions';
import { KARNEXUS_INDUSTRIES } from '../src/config/industries';
import { KARNEXUS_INSIGHTS } from '../src/config/workAndInsights';
import {
  MODULE_SUPPORT_ENABLED,
  PRODUCTS_ENABLED,
  isProductPath,
} from '../src/config/featureFlags';

function extractSitemapPaths(): string[] {
  const sitemapPath = resolve(process.cwd(), 'public/sitemap.xml');
  const xml = readFileSync(sitemapPath, 'utf-8');
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  return matches.map((m) => {
    const loc = m[1].trim();
    expect(loc.startsWith(SITE_ORIGIN), `Unexpected sitemap origin in ${loc}`).toBe(true);
    const pathname = loc.slice(SITE_ORIGIN.length);
    return pathname || '/';
  });
}

describe('Sitemap completeness and Edge/SPA SEO metadata integrity', () => {
  const sitemapPaths = extractSitemapPaths();

  it('contains all expected canonical routes with zero duplicates and respects feature flags', () => {
    const expectedMinCount =
      (PRODUCTS_ENABLED ? 67 : 59) + (MODULE_SUPPORT_ENABLED ? 1 : 0);
    expect(sitemapPaths.length).toBeGreaterThanOrEqual(expectedMinCount);
    const uniquePaths = new Set(sitemapPaths);
    expect(uniquePaths.size).toBe(sitemapPaths.length);

    // Core high-priority pages
    expect(uniquePaths.has('/')).toBe(true);
    expect(uniquePaths.has('/scope-estimator')).toBe(true);
    expect(uniquePaths.has('/services/dedicated-development-team')).toBe(true);
    expect(uniquePaths.has('/project-enquiry')).toBe(true);

    expect(uniquePaths.has('/odoo-module-support')).toBe(MODULE_SUPPORT_ENABLED);

    if (PRODUCTS_ENABLED) {
      expect(uniquePaths.has('/products/razorpay-odoo-connector')).toBe(true);
      expect(uniquePaths.has('/products/stripe-odoo-connector')).toBe(true);
      expect(uniquePaths.has('/products/shiprocket-odoo-connector')).toBe(true);
    } else {
      const leakedProductPaths = sitemapPaths.filter((path) => isProductPath(path));
      expect(leakedProductPaths).toEqual([]);
    }

    // All 4 regional pages
    for (const region of KARNEXUS_REGIONS) {
      expect(uniquePaths.has(`/regions/${region.slug}`)).toBe(true);
    }

    // All 5 industry solution pages
    for (const industry of KARNEXUS_INDUSTRIES) {
      expect(uniquePaths.has(industry.path)).toBe(true);
    }

    // All 10 standalone insight guides
    for (const insight of KARNEXUS_INSIGHTS) {
      expect(uniquePaths.has(`/insights/${insight.slug}`)).toBe(true);
    }
  });

  it('resolves every single sitemap route to valid SEO metadata and Schema.org JSON-LD', () => {
    for (const path of sitemapPaths) {
      const seo = resolveRouteSeo(path);
      expect(seo.isKnownRoute, `Expected known route for ${path}`).toBe(true);
      expect(
        seo.canonicalPath.startsWith('/'),
        `Invalid canonical path ${seo.canonicalPath} for ${path}`
      ).toBe(true);
      expect(
        resolveRouteSeo(seo.canonicalPath).isKnownRoute,
        `Canonical target ${seo.canonicalPath} is not a known route`
      ).toBe(true);
      expect(seo.title.length, `Short or missing title for ${path}`).toBeGreaterThanOrEqual(15);
      expect(
        seo.description.length,
        `Short or missing description for ${path}`
      ).toBeGreaterThanOrEqual(50);
      expect(seo.ogImage, `OG image mismatch for ${path}`).toBe(OG_IMAGE_URL);
      expect(seo.breadcrumbs.length, `Missing breadcrumbs for ${path}`).toBeGreaterThanOrEqual(1);

      const graph = seo.jsonLd['@graph'];
      expect(Array.isArray(graph), `Missing @graph JSON-LD for ${path}`).toBe(true);
      expect((graph as unknown[]).length).toBeGreaterThanOrEqual(2);
    }
  });

  it('emits Service (areaServed), FAQPage, and BreadcrumbList JSON-LD on regional landing pages', () => {
    for (const region of KARNEXUS_REGIONS) {
      const seo = resolveRouteSeo(`/regions/${region.slug}`);
      const graph = seo.jsonLd['@graph'] as Array<Record<string, unknown>>;
      const types = graph.map((node) => node['@type']);

      expect(types).toContain('Organization');
      expect(types).toContain('Service');
      expect(types).toContain('FAQPage');
      expect(types).toContain('BreadcrumbList');

      const serviceNode = graph.find((node) => node['@type'] === 'Service');
      expect(serviceNode?.areaServed).toBeDefined();
    }
  });

  it('keeps public/rss.xml in 100% parity with all 10 standalone insights plus valid favicon and manifest', () => {
    const rssXml = readFileSync(resolve(process.cwd(), 'public/rss.xml'), 'utf-8');
    expect(rssXml).toContain('<rss version="2.0"');
    for (const insight of KARNEXUS_INSIGHTS) {
      expect(rssXml).toContain(`${SITE_ORIGIN}/insights/${insight.slug}`);
    }

    const faviconSvg = readFileSync(resolve(process.cwd(), 'public/favicon.svg'), 'utf-8');
    expect(faviconSvg).toContain('<svg');

    const manifestRaw = readFileSync(resolve(process.cwd(), 'public/site.webmanifest'), 'utf-8');
    const manifest = JSON.parse(manifestRaw) as { name: string; theme_color: string };
    expect(manifest.name).toBe('Karnexus');
    expect(manifest.theme_color).toBe('#101B2D');
  });

  it('flags unknown URLs as isKnownRoute: false so Cloudflare Worker emits true HTTP 404', () => {
    const invalidPaths = [
      '/this-route-does-not-exist',
      '/regions/antarctica',
      '/solutions/unknown-sector',
      '/insights/nonexistent-guide',
      '/services/unknown-service',
      '/products/unknown-connector',
    ];

    for (const path of invalidPaths) {
      const seo = resolveRouteSeo(path);
      expect(seo.isKnownRoute, `Expected 404 flag for ${path}`).toBe(false);
    }
  });
});
