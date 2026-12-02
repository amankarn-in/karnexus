/**
 * Central Feature Flags
 *
 * Edge-safe, zero-dependency feature flags shared across the React SPA,
 * SEO utilities, and Cloudflare Worker runtime.
 *
 * Flipping `PRODUCTS_ENABLED` to `true` (or replacing it with a dynamic
 * backend/CMS flag in the future) restores the full Products catalog,
 * Odoo connector pages, and Odoo Module Support portal without rewriting
 * any page or component code.
 */

export const PRODUCTS_ENABLED = false;

export const PRODUCTS_REDIRECT_TARGET = '/services';

const HIDDEN_PRODUCT_EXACT_PATHS = new Set<string>([
  '/products',
  '/odoo-module-support',
  '/support',
]);

function normalizeFlagPath(pathname: string): string {
  const withoutQuery = pathname.split('?')[0].split('#')[0];
  if (withoutQuery.length > 1 && withoutQuery.endsWith('/')) {
    return withoutQuery.slice(0, -1).toLowerCase();
  }
  return (withoutQuery || '/').toLowerCase();
}

/**
 * Returns true if the pathname belongs to the Products catalog or
 * Odoo Module Support routes.
 */
export function isProductOrSupportPath(pathname: string): boolean {
  const normalized = normalizeFlagPath(pathname);
  if (HIDDEN_PRODUCT_EXACT_PATHS.has(normalized)) {
    return true;
  }
  return normalized.startsWith('/products/');
}

/**
 * Returns true when Products & Module Support are currently hidden
 * and the requested path should redirect to `PRODUCTS_REDIRECT_TARGET`.
 */
export function isHiddenProductPath(pathname: string): boolean {
  return !PRODUCTS_ENABLED && isProductOrSupportPath(pathname);
}
