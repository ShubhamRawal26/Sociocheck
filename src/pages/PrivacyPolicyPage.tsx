import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, EyeOff, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const PrivacyPolicyPage: React.FC = () => {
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
        <div className="mb-10 pb-8 border-b border-wise-ink/10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs font-bold mb-4">
            <Shield size={13} />
            <span>Privacy First • Zero-Log Guarantee</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-wise-ink tracking-tight font-sans mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-wise-mute">
            Effective Date: January 1, 2026 • Last Updated: November 2026
          </p>
        </div>

        {/* Highlight Callout: Zero Knowledge Architecture */}
        <div className="bg-wise-canvas rounded-wise-xl p-6 sm:p-7 border border-wise-primary-neutral/60 shadow-xs mb-10">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-wise-lg bg-wise-primary flex items-center justify-center shrink-0 text-wise-on-primary">
              <EyeOff size={20} />
            </div>
            <div>
              <h3 className="text-lg font-black text-wise-ink tracking-tight font-sans mb-1.5">
                Our Core Guarantee: We Never Store or Sell Searched Handles
              </h3>
              <p className="text-sm text-wise-body leading-relaxed font-normal">
                Unlike traditional domain or username search engines that log your queries to front-run or scalp valuable usernames, SocioCheck operates a zero-knowledge query architecture. Handles entered into our checker are evaluated in real time through public platform endpoints and never written to any database.
              </p>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-10 text-wise-body text-sm leading-relaxed font-normal">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              1. Information We Do Not Collect
            </h2>
            <p>
              When you use SocioCheck to check handle availability across YouTube, Facebook, Instagram, LinkedIn, X, Reddit, and other networks:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-wise-body">
              <li><strong>No Search Logging:</strong> We do not record, store, log, or index usernames entered into the search field.</li>
              <li><strong>No Personal Identifiers:</strong> We do not require accounts, passwords, email addresses, phone numbers, or credit cards.</li>
              <li><strong>No User Profiling:</strong> We do not build user behavioral profiles, cross-site tracking fingerprints, or advertising dossiers.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              2. Technical Data & Transient Probes
            </h2>
            <p>
              To execute verified availability checks, our software sends client-side queries or transient proxy probes to public social network APIs (e.g., GitHub REST API, Bluesky AT Protocol, Substack HTTP status codes). These requests contain only the handle string required to return HTTP status codes (200, 404, or 403). No user identity data is attached.
            </p>
            <p>
              Transient web server logs (such as IP addresses and request timestamps) are retained in volatile RAM for DDoS mitigation, rate limiting, and server health monitoring for a maximum of 24 hours before automatic purging.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              3. Cookies and Local Storage
            </h2>
            <p>
              SocioCheck uses minimal browser LocalStorage strictly for user experience preferences:
            </p>
            <div className="bg-wise-canvas rounded-wise-lg p-4 border border-wise-ink/10 space-y-2">
              <div className="flex justify-between items-center text-xs pb-1 border-b border-wise-ink/5">
                <span className="font-mono font-bold text-wise-ink">sociocheck-theme</span>
                <span className="text-wise-mute">Stores your preference: Light or Dark Mode</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono font-bold text-wise-ink">sociocheck-cookies</span>
                <span className="text-wise-mute">Stores your cookie consent preferences</span>
              </div>
            </div>
            <p>
              We do not deploy third-party advertising cookies, marketing pixels, or tracking beacons. You can clear local storage at any time via your browser settings.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              4. External Platform Links
            </h2>
            <p>
              When a handle is marked available or requires direct verification, SocioCheck provides direct links to the relevant social platform registration or profile pages. Once you navigate away to a third-party platform (such as youtube.com or linkedin.com), their respective privacy policies and terms govern your interaction.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              5. Your Rights Under GDPR & CCPA
            </h2>
            <p>
              Under the European General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA):
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>You have the right to know what personal data is processed (we process none).</li>
              <li>You have the right to request deletion of personal information.</li>
              <li>We do not sell, rent, or trade personal data to any third parties.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-3 pb-8">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              6. Contact & Data Protection Officer
            </h2>
            <p>
              If you have inquiries or questions regarding our zero-log architecture or privacy practices, reach out to our team:
            </p>
            <div className="p-4 bg-wise-canvas rounded-wise-lg border border-wise-ink/10 text-xs font-mono">
              <p>Email: <a href="mailto:privacy@sociocheck.com" className="text-wise-ink font-bold underline">privacy@sociocheck.com</a></p>
              <p className="mt-1">Security & Compliance: SocioCheck Technologies Inc.</p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};
