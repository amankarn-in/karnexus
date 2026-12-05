/**
 * Central Feature Flags
 *
 * Edge-safe, zero-dependency feature flags shared across the React SPA,
 * SEO utilities, and Cloudflare Worker runtime.
 *
 * - `PRODUCTS_ENABLED`: controls the commercial Products catalog & connector pages
 *   (`/products`, `/products/*`). Flip to `true` (or wire to a dynamic source later)
 *   to restore the full product catalog without rewriting page code.
 * - `MODULE_SUPPORT_ENABLED`: controls the Odoo Apps Store Module Support portal
 *   (`/odoo-module-support`, `/support`) and module support entry points on
 *   `/project-enquiry` and `/contact`.
 */

export const PRODUCTS_ENABLED = false;

export const MODULE_SUPPORT_ENABLED = true;

export const PRODUCTS_REDIRECT_TARGET = '/services';

const MODULE_SUPPORT_PATHS = new Set<string>(['/odoo-module-support', '/support']);

function normalizeFlagPath(pathname: string): string {
  const withoutQuery = pathname.split('?')[0].split('#')[0];
  if (withoutQuery.length > 1 && withoutQuery.endsWith('/')) {
    return withoutQuery.slice(0, -1).toLowerCase();
  }
  return (withoutQuery || '/').toLowerCase();
}

/**
 * Returns true if the pathname belongs to the Products catalog (`/products` or `/products/*`).
 */
export function isProductPath(pathname: string): boolean {
  const normalized = normalizeFlagPath(pathname);
  return normalized === '/products' || normalized.startsWith('/products/');
}

/**
 * Returns true if the pathname belongs to the Odoo Module Support portal.
 */
export function isModuleSupportPath(pathname: string): boolean {
  return MODULE_SUPPORT_PATHS.has(normalizeFlagPath(pathname));
}

/**
 * Returns true if the pathname belongs to either the Products catalog or
 * Odoo Module Support routes.
 */
export function isProductOrSupportPath(pathname: string): boolean {
  return isProductPath(pathname) || isModuleSupportPath(pathname);
}

/**
 * Returns true when the requested path is currently hidden behind a feature flag
 * and should redirect to `PRODUCTS_REDIRECT_TARGET`.
 */
export function isHiddenProductPath(pathname: string): boolean {
  if (!PRODUCTS_ENABLED && isProductPath(pathname)) {
    return true;
  }
  if (!MODULE_SUPPORT_ENABLED && isModuleSupportPath(pathname)) {
    return true;
  }
  return false;
}
