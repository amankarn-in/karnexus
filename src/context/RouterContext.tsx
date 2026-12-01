import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { captureAttribution } from '../utils/attribution';
import { resolveRouteSeo, SITE_ORIGIN } from '../config/seo';
import { trackEvent, trackPageView } from '../utils/analytics';

export type RoutePath =
  | '/'
  | '/services'
  | '/services/enterprise-software-development'
  | '/services/custom-erp-development'
  | '/services/custom-software-development'
  | '/services/web-application-development'
  | '/services/saas-development'
  | '/services/backend-api-development'
  | '/services/python-development'
  | '/services/django-development'
  | '/services/fastapi-development'
  | '/services/system-integration'
  | '/services/api-integration'
  | '/services/cloud-devops'
  | '/services/application-modernization'
  | '/services/business-process-automation'
  | '/services/odoo-development'
  | '/services/dedicated-development-team'
  | '/solutions'
  | '/solutions/manufacturing'
  | '/solutions/distribution'
  | '/solutions/retail-ecommerce'
  | '/solutions/logistics'
  | '/solutions/professional-services'
  | '/regions/india'
  | '/regions/middle-east'
  | '/regions/europe'
  | '/regions/north-america'
  | '/scope-estimator'
  | '/custom-erp-development'
  | '/odoo-services'
  | '/odoo-module-support'
  | '/support'
  | '/python-development'
  | '/odoo-editions-and-hosting'
  | '/odoo-faqs'
  | '/products'
  | '/products/odoo-connectors'
  | '/products/leadsquared-odoo-connector'
  | '/products/kylas-odoo-connector'
  | '/products/freshsales-odoo-connector'
  | '/products/razorpay-odoo-connector'
  | '/products/stripe-odoo-connector'
  | '/products/shiprocket-odoo-connector'
  | '/work'
  | '/work/case-studies'
  | '/work/solution-blueprints'
  | '/insights'
  | '/insights/articles'
  | '/insights/technical-guides'
  | '/insights/business-guides'
  | '/industries'
  | '/about'
  | '/about/our-approach'
  | '/about/engineering-principles'
  | '/contact'
  | '/project-enquiry'
  | '/privacy-policy'
  | '/terms-and-conditions';

interface RouterContextType {
  currentPath: string;
  currentSearch: string;
  navigate: (path: string, hash?: string) => void;
}

const RouterContext = createContext<RouterContextType | null>(null);

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertRouteJsonLd(jsonLd: Record<string, unknown>): void {
  let script =
    document.getElementById('knx-route-jsonld') ||
    document.querySelector('script[type="application/ld+json"]');
  if (!script) {
    script = document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.id = 'knx-route-jsonld';
  script.textContent = JSON.stringify(jsonLd);
}

interface RouterProviderProps {
  children: ReactNode;
}

export const RouterProvider: React.FC<RouterProviderProps> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [currentSearch, setCurrentSearch] = useState<string>(() => {
    return window.location.search || '';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setCurrentSearch(window.location.search || '');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Capture first-touch UTM parameters and current source page for lead attribution
  useEffect(() => {
    captureAttribution(currentPath, currentSearch);
  }, [currentPath, currentSearch]);

  const navigate = useCallback((path: string, hash?: string) => {
    const parsed = new URL(path, window.location.origin);
    const nextPathname = parsed.pathname || '/';
    const nextSearch = parsed.search || '';
    const nextHash = hash !== undefined ? hash : parsed.hash || '';
    const targetUrl = `${nextPathname}${nextSearch}${nextHash}`;

    const hasChanged =
      window.location.pathname !== nextPathname ||
      window.location.search !== nextSearch ||
      (nextHash && window.location.hash !== nextHash);

    if (hasChanged) {
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(nextPathname);
      setCurrentSearch(nextSearch);

      if (nextHash) {
        setTimeout(() => {
          const el = document.querySelector(nextHash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (nextHash) {
      const el = document.querySelector(nextHash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  // Sync dynamic document title, canonical URL, OpenGraph, Twitter cards, JSON-LD & page_view
  useEffect(() => {
    const seo = resolveRouteSeo(currentPath);
    const canonicalUrl =
      seo.canonicalPath === '/' ? SITE_ORIGIN : `${SITE_ORIGIN}${seo.canonicalPath}`;

    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertCanonical(canonicalUrl);
    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', seo.ogImage);
    upsertMetaTag('property', 'og:image:alt', seo.ogImageAlt);
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', seo.ogImage);
    upsertRouteJsonLd(seo.jsonLd);

    trackPageView(currentPath, seo.title);
  }, [currentPath]);

  return (
    <RouterContext.Provider value={{ currentPath, currentSearch, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  children: ReactNode;
}

export const Link: React.FC<LinkProps> = ({ href, className, children, onClick, ...props }) => {
  const { navigate, currentPath } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('mailto:')) {
      trackEvent('contact_email_click', {
        source_page: currentPath,
        destination: 'mailto',
      });
    } else if (href.includes('wa.me') || href.includes('whatsapp.com')) {
      trackEvent('contact_whatsapp_click', {
        source_page: currentPath,
        destination: 'whatsapp',
      });
    }

    if (onClick) {
      onClick(e);
    }

    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      props.target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }

    e.preventDefault();

    const [pathAndSearch, hashPart] = href.split('#');
    const targetPath = pathAndSearch || currentPath;
    const targetHash = hashPart ? `#${hashPart}` : undefined;

    navigate(targetPath, targetHash);
  };

  const hrefPathOnly = href.split('#')[0].split('?')[0];
  const isActive =
    currentPath === hrefPathOnly ||
    (hrefPathOnly !== '/' && hrefPathOnly !== '' && currentPath.startsWith(hrefPathOnly));

  return (
    <a
      href={href}
      className={className}
      onClick={handleClick}
      aria-current={isActive ? 'page' : undefined}
      {...props}
    >
      {children}
    </a>
  );
};
