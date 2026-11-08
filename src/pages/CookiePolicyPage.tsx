import React from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Settings, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface CookiePolicyPageProps {
  onOpenPreferences?: () => void;
}

export const CookiePolicyPage: React.FC<CookiePolicyPageProps> = ({ onOpenPreferences }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Navigation Breadcrumb */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-wise-body hover:text-wise-ink mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Universal Checker</span>
        </Link>

        {/* Header Section */}
        <div className="mb-10 pb-8 border-b border-wise-ink/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-wise-pill bg-wise-canvas border border-wise-ink/10 text-wise-body text-xs font-bold mb-4 shadow-xs">
              <Cookie size={13} />
              <span>EU & ePrivacy Directive Compliance</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-wise-ink tracking-tight font-sans mb-3">
              Cookie Policy
            </h1>
            <p className="text-sm text-wise-mute">
              Last Updated: November 2026 • SocioCheck Cookie Framework
            </p>
          </div>

          {onOpenPreferences && (
            <button
              type="button"
              onClick={onOpenPreferences}
              className="flex items-center gap-2 px-5 py-2.5 rounded-wise-xl bg-wise-ink text-wise-canvas text-xs font-bold hover:bg-wise-ink/90 active:scale-95 transition-all shadow-xs shrink-0 cursor-pointer"
            >
              <Settings size={14} />
              <span>Cookie Preferences</span>
            </button>
          )}
        </div>

        {/* Summary Callout */}
        <div className="bg-wise-canvas rounded-wise-xl p-6 border border-wise-ink/10 shadow-xs mb-10">
          <h3 className="font-black text-wise-ink text-base mb-2 font-sans">
            Minimal & Essential Storage Only
          </h3>
          <p className="text-sm text-wise-body leading-relaxed">
            SocioCheck does not use third-party advertising cookies, cross-domain profiling, or surveillance trackers. We only store minimal, strictly functional client-side preferences (such as your Light/Dark mode choice and cookie consent decision) in your browser’s standard HTML5 LocalStorage.
          </p>
        </div>

        {/* Table of Storage Keys */}
        <div className="space-y-4 mb-10">
          <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
            Inventory of Client-Side Storage
          </h2>
          <div className="overflow-x-auto rounded-wise-xl border border-wise-ink/10 bg-wise-canvas shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-wise-canvas-soft border-b border-wise-ink/10 text-wise-ink font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Identifier / Key</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Classification</th>
                  <th className="py-3 px-4">Purpose</th>
                  <th className="py-3 px-4">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wise-ink/5 text-wise-body font-mono">
                <tr>
                  <td className="py-3 px-4 font-bold text-wise-ink">sociocheck-theme</td>
                  <td className="py-3 px-4">LocalStorage</td>
                  <td className="py-3 px-4 font-sans font-semibold text-wise-positive">Functional</td>
                  <td className="py-3 px-4 font-sans font-normal">Remembers your Light/Dark/System theme choice</td>
                  <td className="py-3 px-4 font-sans font-normal">Persistent until cleared</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-wise-ink">sociocheck-cookies</td>
                  <td className="py-3 px-4">LocalStorage</td>
                  <td className="py-3 px-4 font-sans font-semibold text-wise-positive">Strictly Necessary</td>
                  <td className="py-3 px-4 font-sans font-normal">Records your cookie consent acceptance</td>
                  <td className="py-3 px-4 font-sans font-normal">1 Year</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-wise-ink">?u=username</td>
                  <td className="py-3 px-4">URL Query Parameter</td>
                  <td className="py-3 px-4 font-sans font-semibold text-wise-positive">Functional</td>
                  <td className="py-3 px-4 font-sans font-normal">Allows bookmarking and sharing handle audit links</td>
                  <td className="py-3 px-4 font-sans font-normal">Session / URL bar</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8 text-wise-body text-sm leading-relaxed font-normal">
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              How to Control Cookies in Your Browser
            </h2>
            <p>
              In addition to our built-in Preferences manager, all major browsers (Google Chrome, Apple Safari, Mozilla Firefox, Microsoft Edge) provide settings to view, block, or delete cookies and local storage tokens. Please note that clearing LocalStorage will reset your theme preference to the system default.
            </p>
          </section>

          <section className="space-y-3 pb-8">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              Questions Regarding Cookie Governance
            </h2>
            <p>
              For any questions regarding our compliance with the ePrivacy Directive or GDPR:
            </p>
            <div className="p-4 bg-wise-canvas rounded-wise-lg border border-wise-ink/10 text-xs font-mono">
              <p>Email: <a href="mailto:privacy@sociocheck.com" className="text-wise-ink font-bold underline">privacy@sociocheck.com</a></p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};
