import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CustomErpServicesPage } from './pages/CustomErpServicesPage';
import { OdooServicesPage } from './pages/OdooServicesPage';
import { OdooModuleSupportPage } from './pages/OdooModuleSupportPage';
import { PythonServicesPage } from './pages/PythonServicesPage';
import { OdooEditionsAndHostingPage } from './pages/OdooEditionsAndHostingPage';
import { OdooFaqsPage } from './pages/OdooFaqsPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppContent: React.FC = () => {
  const { currentPath } = useRouter();

  const renderCurrentPage = () => {
    const normalizedPath = currentPath.length > 1 ? currentPath.replace(/\/$/, '') : currentPath;

    if (normalizedPath.startsWith('/products/')) {
      const slug = normalizedPath.replace('/products/', '');
      return <ProductDetailPage slug={slug} />;
    }

    switch (normalizedPath) {
      case '/':
        return <HomePage />;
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
      case '/products':
        return <ProductsPage />;
      case '/industries':
        return <IndustriesPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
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
      <main id="main-content" className="grow">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer />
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
