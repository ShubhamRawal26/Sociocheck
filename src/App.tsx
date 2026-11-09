import React, { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastContainer } from './components/Toast';
import type { ToastMessage } from './components/Toast';

import { HomePage } from './pages/HomePage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { CookiePolicyPage } from './pages/CookiePolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServerErrorPage } from './pages/ServerErrorPage';

// Scroll to top automatically on route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const AppContent: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [forceOpenCookies, setForceOpenCookies] = useState(false);
  const [hasSearchResults, setHasSearchResults] = useState(false);

  const addToast = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleResetHome = () => {
    if (window.location.pathname === '/') {
      const url = new URL(window.location.href);
      url.search = '';
      window.history.replaceState({}, '', url.toString());
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-wise-canvas-soft flex flex-col font-sans text-wise-ink selection:bg-wise-primary selection:text-wise-ink transition-colors">
      <ScrollToTop />

      {/* Header with Sticky Navigation & Theme Slider */}
      <Header onReset={handleResetHome} hasSearched={hasSearchResults} />

      {/* Primary Route Views */}
      <div className="flex-1 flex flex-col">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onShowToast={addToast}
                onHasResultsChange={setHasSearchResults}
              />
            }
          />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route
            path="/cookies"
            element={
              <CookiePolicyPage
                onOpenPreferences={() => setForceOpenCookies(true)}
              />
            }
          />
          {/* Dedicated 500 error route for status and diagnostics */}
          <Route path="/500" element={<ServerErrorPage />} />
          {/* Universal 404 handler for all unknown routes */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      {/* Full Production SaaS Footer */}
      <Footer onOpenCookiePreferences={() => setForceOpenCookies(true)} />

      {/* Cookie Consent Banner & Preferences Modal */}
      <CookieBanner
        forceOpenPreferences={forceOpenCookies}
        onClosePreferences={() => setForceOpenCookies(false)}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppContent />
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
