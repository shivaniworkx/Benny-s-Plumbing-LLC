import { BrowserRouter, Routes, Route, useParams, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import Header, { StickyCallBar } from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import ServiceAreas from '@/pages/ServiceAreas';
import ServicePage from '@/pages/ServicePage';
import AreaPage from '@/pages/AreaPage';
import Contact from '@/pages/Contact';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsAndConditions from '@/pages/TermsAndConditions';
import Guides from '@/pages/Guides';
import GuideDetail from '@/pages/GuideDetail';
import NotFound from '@/pages/NotFound';
import { services } from '@/data/services';
import { areas } from '@/data/areas';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function SlugPage() {
  const { slug } = useParams();

  const area = areas.find((a) => `plumber-${a.slug}` === slug);
  if (area) return <AreaPage areaSlug={area.slug} />;

  const legacyArea = areas.find((a) => a.slug === slug);
  if (legacyArea) return <Navigate to={`/plumber-${legacyArea.slug}`} replace />;

  const combo = services
    .flatMap((s) => areas.map((a) => ({ s, a })))
    .find(({ s, a }) => `${s.slug}-${a.slug}` === slug);
  if (combo) return <ServicePage serviceSlug={combo.s.slug} areaSlug={combo.a.slug} />;

  return <NotFound />;
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/guides/:slug" element={<GuideDetail />} />
          <Route path="/:slug" element={<SlugPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
