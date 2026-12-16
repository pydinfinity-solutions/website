import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { api } from './api/client';
import { FALLBACK_SERVICES } from './data/fallbackContent';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesIndexPage from './pages/ServicesIndexPage';
import ServicePage from './pages/ServicePage';
import PortfolioPage from './pages/PortfolioPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import SignInPage from './pages/SignInPage';
import MyApplicationsPage from './pages/MyApplicationsPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';

const HOME_SECTION_IDS = ['top', 'services', 'portfolio', 'about', 'testimonials', 'careers', 'contact'];

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const location = useLocation();
  const activeSection = useActiveSection(HOME_SECTION_IDS, location.pathname === '/');

  useEffect(() => {
    api
      .getServices()
      .then((res) => {
        if (res.services?.length) {
          setServices(res.services);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Navbar services={services} activeSection={activeSection} />

      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage services={services} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesIndexPage services={services} />} />
          <Route path="/services/:slug" element={<ServicePage services={services} />} />
          <Route
            path="/website-development"
            element={<Navigate to="/services/website-development" replace />}
          />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/apply/:slug" element={<CareersPage />} />
          <Route path="/my-applications" element={<MyApplicationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/support" element={<LegalPage type="support" />} />
          <Route path="/blog" element={<LegalPage type="blog" />} />
          <Route path="/seo-checklist" element={<LegalPage type="seoChecklist" />} />
          <Route path="/faqs" element={<LegalPage type="faqs" />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/cookies" element={<LegalPage type="cookies" />} />
          <Route path="/refund-policy" element={<LegalPage type="refund" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <FloatingActions />
      <CookieBanner />
    </>
  );
}
