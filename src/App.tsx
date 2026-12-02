import React, { Suspense, useEffect } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsentBanner } from './components/ConsentBanner';
import { HomePage } from './pages/HomePage';
import { isHiddenProductPath, PRODUCTS_REDIRECT_TARGET } from './config/featureFlags';

// Route-level code splitting for Core Web Vitals while keeping HomePage eager for instant LCP
const ServicesHubPage = React.lazy(() =>
  import('./pages/ServicesHubPage').then((m) => ({ default: m.ServicesHubPage }))
);
const ServiceDetailPage = React.lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const CustomErpServicesPage = React.lazy(() =>
  import('./pages/CustomErpServicesPage').then((m) => ({ default: m.CustomErpServicesPage }))
);
const OdooServicesPage = React.lazy(() =>
  import('./pages/OdooServicesPage').then((m) => ({ default: m.OdooServicesPage }))
);
const OdooModuleSupportPage = React.lazy(() =>
  import('./pages/OdooModuleSupportPage').then((m) => ({ default: m.OdooModuleSupportPage }))
);
const PythonServicesPage = React.lazy(() =>
  import('./pages/PythonServicesPage').then((m) => ({ default: m.PythonServicesPage }))
);
const OdooEditionsAndHostingPage = React.lazy(() =>
  import('./pages/OdooEditionsAndHostingPage').then((m) => ({
    default: m.OdooEditionsAndHostingPage,
  }))
);
const OdooFaqsPage = React.lazy(() =>
  import('./pages/OdooFaqsPage').then((m) => ({ default: m.OdooFaqsPage }))
);
const ProductsPage = React.lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = React.lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const IndustriesPage = React.lazy(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage }))
);
const IndustryDetailPage = React.lazy(() =>
  import('./pages/IndustryDetailPage').then((m) => ({ default: m.IndustryDetailPage }))
);
const RegionDetailPage = React.lazy(() =>
  import('./pages/RegionDetailPage').then((m) => ({ default: m.RegionDetailPage }))
);
const ScopeEstimatorPage = React.lazy(() =>
  import('./pages/ScopeEstimatorPage').then((m) => ({ default: m.ScopeEstimatorPage }))
);
const WorkPage = React.lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const InsightsPage = React.lazy(() =>
  import('./pages/InsightsPage').then((m) => ({ default: m.InsightsPage }))
);
const InsightDetailPage = React.lazy(() =>
  import('./pages/InsightDetailPage').then((m) => ({ default: m.InsightDetailPage }))
);
const AboutPage = React.lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = React.lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = React.lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const NotFoundPage = React.lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const RouteLoadingFallback: React.FC = () => (
  <div className="min-h-[65vh] bg-[#F4F7FA]" aria-busy="true" aria-live="polite">
    <div className="bg-[#101B2D] border-b border-[#243551] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="h-3 w-40 rounded bg-slate-700/60" />
        <div className="h-10 w-2/3 max-w-xl rounded bg-slate-700/50" />
        <div className="h-5 w-1/2 max-w-md rounded bg-slate-800/70" />
      </div>
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const { currentPath, navigate } = useRouter();

  useEffect(() => {
    if (isHiddenProductPath(currentPath)) {
      navigate(PRODUCTS_REDIRECT_TARGET);
    }
  }, [currentPath, navigate]);

  const renderCurrentPage = () => {
    const normalizedPath = currentPath.length > 1 ? currentPath.replace(/\/$/, '') : currentPath;

    if (isHiddenProductPath(normalizedPath)) {
      return <ServicesHubPage />;
    }

    if (normalizedPath === '/products/odoo-connectors') {
      return <ProductsPage key="odoo-connectors" odooConnectorsView />;
    }

    if (normalizedPath.startsWith('/products/')) {
      const slug = normalizedPath.replace('/products/', '');
      return <ProductDetailPage key={slug} slug={slug} />;
    }

    if (normalizedPath.startsWith('/services/')) {
      const slug = normalizedPath.replace('/services/', '');
      return <ServiceDetailPage key={slug} slug={slug} />;
    }

    if (normalizedPath.startsWith('/solutions/')) {
      const slug = normalizedPath.replace('/solutions/', '');
      return <IndustryDetailPage key={slug} slug={slug} />;
    }

    if (normalizedPath.startsWith('/regions/')) {
      const slug = normalizedPath.replace('/regions/', '');
      return <RegionDetailPage key={slug} slug={slug} />;
    }

    if (normalizedPath === '/scope-estimator') {
      return <ScopeEstimatorPage />;
    }

    // Match Insights collection filter routes BEFORE standalone /insights/:slug pages
    if (normalizedPath === '/insights') {
      return <InsightsPage key="insights-all" initialFilter="all" />;
    }
    if (normalizedPath === '/insights/articles') {
      return <InsightsPage key="insights-articles" initialFilter="article" />;
    }
    if (normalizedPath === '/insights/technical-guides') {
      return <InsightsPage key="insights-guides" initialFilter="technical-guide" />;
    }
    if (normalizedPath === '/insights/business-guides') {
      return <InsightsPage key="insights-business" initialFilter="business-guide" />;
    }
    if (normalizedPath.startsWith('/insights/')) {
      const slug = normalizedPath.replace('/insights/', '');
      return <InsightDetailPage key={slug} slug={slug} />;
    }

    switch (normalizedPath) {
      case '/':
        return <HomePage />;
      case '/services':
        return <ServicesHubPage />;
      case '/solutions':
      case '/industries':
        return <IndustriesPage />;
      case '/products':
        return <ProductsPage key="products-all" />;
      case '/work':
        return <WorkPage key="work-all" initialView="all" />;
      case '/work/solution-blueprints':
        return <WorkPage key="work-blueprints" initialView="blueprints" />;
      case '/work/case-studies':
        return <WorkPage key="work-case-studies" initialView="case-studies" />;
      case '/about':
        return <AboutPage key="about-overview" />;
      case '/about/our-approach':
        return <AboutPage key="about-approach" initialSection="approach" />;
      case '/about/engineering-principles':
        return <AboutPage key="about-principles" initialSection="principles" />;
      case '/project-enquiry':
        return <ContactPage key="project-enquiry" mode="project-enquiry" />;
      case '/contact':
        return <ContactPage key="contact" mode="contact" />;
      // Legacy top-level aliases preserved for uninterrupted links & SEO
      case '/custom-erp-development':
        return <CustomErpServicesPage />;
      case '/odoo-services':
        return <OdooServicesPage />;
      case '/odoo-module-support':
      case '/support':
        return <OdooModuleSupportPage />;
      case '/python-development':
        return <PythonServicesPage />;
      case '/odoo-editions-and-hosting':
        return <OdooEditionsAndHostingPage />;
      case '/odoo-faqs':
        return <OdooFaqsPage />;
      case '/privacy-policy':
        return <LegalPage variant="privacy" />;
      case '/terms-and-conditions':
        return <LegalPage variant="terms" />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#101B2D] font-sans selection:bg-[#176B87]/20 selection:text-[#101B2D]">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#101B2D] focus:px-4 focus:py-2 focus:text-white focus:outline-none focus:ring-2 focus:ring-[#38B6A5]"
      >
        Skip to main content
      </a>

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="grow focus:outline-none">
        <Suspense fallback={<RouteLoadingFallback />}>{renderCurrentPage()}</Suspense>
      </main>

      {/* Footer */}
      <Footer />

      {/* EU/GDPR Opt-In Analytics Consent Bar */}
      <ConsentBanner />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
