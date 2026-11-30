import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { getProductBySlug } from '../config/products';

export type RoutePath =
  | '/'
  | '/custom-erp-development'
  | '/odoo-services'
  | '/odoo-module-support'
  | '/support'
  | '/python-development'
  | '/odoo-editions-and-hosting'
  | '/odoo-faqs'
  | '/products'
  | '/products/leadsquared-odoo-connector'
  | '/products/kylas-odoo-connector'
  | '/products/freshsales-odoo-connector'
  | '/industries'
  | '/about'
  | '/contact'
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

  // Update dynamic document title and meta description based on route
  useEffect(() => {
    const path = currentPath;
    let title = 'Karnexus | Enterprise ERP Engineering, Odoo Systems & Integration Products';
    let desc =
      'Karnexus designs, builds, integrates, and modernizes enterprise ERP platforms, Odoo systems, custom software, and commercial Odoo integration products.';

    if (path === '/custom-erp-development') {
      title = 'Enterprise ERP Engineering & Custom ERP Development | Karnexus';
      desc =
        'Bespoke enterprise ERP platforms engineered around real operational workflows, financial controls, and long-term maintainability.';
    } else if (path === '/odoo-services') {
      title = 'Odoo Development & Consulting Services | Karnexus';
      desc =
        'End-to-end Odoo engineering including implementation, customization, custom module development, version migration, integrations, and Docker hosting.';
    } else if (path === '/odoo-module-support' || path === '/support') {
      title = 'Odoo Module Support & Enhancement Portal | Karnexus';
      desc =
        'Submit bug reports, setup questions, version upgrade inquiries, or feature enhancement requests for Karnexus Odoo modules and connectors.';
    } else if (path === '/python-development') {
      title = 'Custom Software Development & API Integration | Karnexus';
      desc =
        'Scalable Python, FastAPI, and Django backend systems, REST APIs, webhook integrations, and operational workflow automation.';
    } else if (path === '/odoo-editions-and-hosting') {
      title = 'Odoo Editions & Hosting Architecture Guide | Karnexus';
      desc =
        'Technical comparison of Odoo Community vs Enterprise editions and hosting models including Odoo Online, Odoo.sh, Docker Cloud VPS, and On-Premise.';
    } else if (path === '/odoo-faqs') {
      title = 'Odoo ERP Engineering FAQs | Karnexus';
      desc =
        'Technical answers on Odoo licensing, custom module upgradeability, migration strategies, hosting trade-offs, and system integrations.';
    } else if (path === '/products') {
      title = 'Karnexus Products | Commercial Odoo Integration Connectors';
      desc =
        'Commercial Odoo connectors for CRM platforms (LeadSquared, Kylas, Freshsales), payment gateways, logistics providers, and business communication.';
    } else if (path.startsWith('/products/')) {
      const slug = path.replace('/products/', '').replace(/\/$/, '');
      const product = getProductBySlug(slug);
      if (product) {
        title = `${product.name} | Karnexus Products`;
        desc = product.tagline;
      }
    } else if (path === '/industries') {
      title = 'Industries We Serve | Karnexus Enterprise Systems';
      desc =
        'ERP engineering, custom operational software, and system integrations for Manufacturing, Distribution & Wholesale, Retail & E-commerce, and Professional Services.';
    } else if (path === '/about') {
      title = 'About Karnexus | Enterprise ERP & Software Engineering';
      desc =
        'Learn about Karnexus — combining Karnexus Engineering and Karnexus Products to build connected, maintainable enterprise technology ecosystems.';
    } else if (path === '/contact') {
      title = 'Discuss a Project | Contact Karnexus';
      desc =
        'Start a technical conversation with the Karnexus engineering team about enterprise ERP, Odoo consulting, custom software, or integration products.';
    } else if (path === '/privacy-policy') {
      title = 'Privacy Policy | Karnexus';
      desc = 'How Karnexus collects, protects, and handles project enquiry and support data.';
    } else if (path === '/terms-and-conditions') {
      title = 'Terms & Conditions | Karnexus';
      desc = 'Website terms, product roadmap notices, and third-party trademark disclosures for Karnexus.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }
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
