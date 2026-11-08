import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, Settings, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CookieConsentState {
  necessary: boolean;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

interface CookieBannerProps {
  forceOpenPreferences?: boolean;
  onClosePreferences?: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  forceOpenPreferences,
  onClosePreferences,
}) => {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Preference switches inside the modal
  const [functionalConsent, setFunctionalConsent] = useState(true);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('sociocheck-cookies');
    if (!saved) {
      // Delay showing banner slightly for smooth page load
      const timer = setTimeout(() => setShowBanner(true), 800);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(saved) as CookieConsentState;
        setFunctionalConsent(parsed.functional ?? true);
        setAnalyticsConsent(parsed.analytics ?? false);
      } catch {
        // Fallback
      }
    }
  }, []);

  // When parent triggers modal opening (e.g. from footer link or cookie policy page)
  useEffect(() => {
    if (forceOpenPreferences) {
      setShowModal(true);
    }
  }, [forceOpenPreferences]);

  const savePreferences = (consent: { necessary: boolean; functional: boolean; analytics: boolean }) => {
    const data: CookieConsentState = {
      ...consent,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem('sociocheck-cookies', JSON.stringify(data));
    setShowBanner(false);
    setShowModal(false);
    if (onClosePreferences) onClosePreferences();
  };

  const handleAcceptAll = () => {
    savePreferences({ necessary: true, functional: true, analytics: true });
  };

  const handleEssentialOnly = () => {
    savePreferences({ necessary: true, functional: false, analytics: false });
  };

  const handleSaveModalChoices = () => {
    savePreferences({ necessary: true, functional: functionalConsent, analytics: analyticsConsent });
  };

  const handleCloseModal = () => {
    setShowModal(false);
    if (onClosePreferences) onClosePreferences();
  };

  return (
    <>
      {/* Floating Bottom Cookie Banner */}
      <AnimatePresence>
        {showBanner && !showModal && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-45"
          >
            <div className="bg-wise-canvas rounded-wise-xl p-5 border border-wise-ink/15 shadow-2xl">
              <div className="flex items-start gap-3.5 mb-3.5">
                <div className="w-9 h-9 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/10 flex items-center justify-center shrink-0 text-wise-ink">
                  <Cookie size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-black text-wise-ink tracking-tight font-sans">
                    Privacy & Cookie Choices
                  </h4>
                  <p className="text-xs text-wise-body leading-relaxed mt-1">
                    We use strictly essential local storage to remember your theme preference and keep your queries zero-knowledge.{' '}
                    <Link to="/cookies" className="underline font-semibold text-wise-ink">
                      Cookie details
                    </Link>.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-wise-ink/5">
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="flex-1 py-2 px-3 rounded-wise-pill bg-wise-primary text-wise-on-primary text-xs font-bold hover:bg-wise-primary-active active:scale-95 transition-all text-center"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={handleEssentialOnly}
                  className="flex-1 py-2 px-3 rounded-wise-pill bg-wise-canvas-soft text-wise-ink border border-wise-ink/10 text-xs font-semibold hover:bg-wise-canvas active:scale-95 transition-all text-center"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className="p-2 text-wise-mute hover:text-wise-ink transition-colors rounded-wise-sm"
                  title="Customize Preferences"
                >
                  <Settings size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cookie Preferences Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.18 }}
              className="bg-wise-canvas rounded-wise-xl max-w-lg w-full p-6 sm:p-7 border border-wise-ink/15 shadow-2xl relative"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-wise-ink/10">
                <div className="flex items-center gap-2.5">
                  <Cookie size={20} className="text-wise-primary" />
                  <h3 className="text-lg font-black text-wise-ink font-sans">
                    Cookie & Storage Preferences
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="p-1.5 text-wise-mute hover:text-wise-ink transition-colors rounded-wise-sm"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4 mb-6 text-xs text-wise-body">
                {/* Category 1: Strictly Necessary */}
                <div className="p-3.5 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-wise-ink flex items-center gap-1.5">
                      <Lock size={13} />
                      Strictly Necessary (Always Active)
                    </span>
                    <span className="px-2 py-0.5 rounded-wise-pill bg-wise-ink/10 text-wise-ink font-semibold text-[10px]">
                      Required
                    </span>
                  </div>
                  <p className="text-wise-mute leading-relaxed">
                    Essential for secure website operation, state preservation, and security validation. Cannot be switched off.
                  </p>
                </div>

                {/* Category 2: Functional / Theme */}
                <div className="p-3.5 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-wise-ink">Functional & Theme Memory</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={functionalConsent}
                        onChange={(e) => setFunctionalConsent(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-wise-mute/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-wise-primary"></div>
                    </label>
                  </div>
                  <p className="text-wise-mute leading-relaxed">
                    Stores your choice between Light Mode and Dark Mode in LocalStorage so it persists across reloads.
                  </p>
                </div>

                {/* Category 3: Performance & Telemetry */}
                <div className="p-3.5 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-wise-ink">Anonymous Performance Metrics</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={analyticsConsent}
                        onChange={(e) => setAnalyticsConsent(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-wise-mute/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-wise-primary"></div>
                    </label>
                  </div>
                  <p className="text-wise-mute leading-relaxed">
                    Helps us monitor network probe response times and API gateway latency. No handles or personal IPs are attached.
                  </p>
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-wise-ink/10">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 rounded-wise-pill text-xs font-semibold text-wise-body hover:text-wise-ink transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveModalChoices}
                  className="px-5 py-2.5 rounded-wise-pill bg-wise-ink text-wise-canvas text-xs font-bold hover:bg-wise-ink/90 active:scale-95 transition-all shadow-xs"
                >
                  Save Preferences
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
