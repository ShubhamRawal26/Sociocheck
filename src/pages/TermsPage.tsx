import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const TermsPage: React.FC = () => {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-wise-pill bg-wise-canvas border border-wise-ink/10 text-wise-body text-xs font-bold mb-4 shadow-xs">
            <Scale size={13} />
            <span>Legal Agreement • SocioCheck Terms of Service</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-wise-ink tracking-tight font-sans mb-3">
            Terms & Conditions
          </h1>
          <p className="text-sm text-wise-mute">
            Effective Date: January 1, 2026 • Version 2.4
          </p>
        </div>

        {/* Trademark & Independence Notice */}
        <div className="bg-wise-canvas rounded-wise-xl p-6 border border-wise-ink/15 shadow-xs mb-10">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/10 flex items-center justify-center shrink-0 text-wise-ink font-bold">
              TM
            </div>
            <div>
              <h3 className="text-base font-black text-wise-ink tracking-tight font-sans mb-1.5">
                Trademark Disclaimer & Independent Tool Notice
              </h3>
              <p className="text-sm text-wise-body leading-relaxed font-normal">
                SocioCheck is an independent digital handle availability utility. YouTube, Facebook, Instagram, LinkedIn, X (Twitter), Reddit, GitHub, Twitch, TikTok, Pinterest, Medium, and all other referenced services are registered trademarks of their respective owners. SocioCheck is not affiliated with, sponsored by, or endorsed by any of these entities.
              </p>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-10 text-wise-body text-sm leading-relaxed font-normal">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, or querying handles on SocioCheck, you agree to comply with and be bound by these Terms and Conditions. If you do not agree to all terms stated herein, you must immediately discontinue use of the service.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              2. Nature of the Service & Zero Guesswork Disclaimer
            </h2>
            <p>
              SocioCheck provides real-time availability checks by querying public platform endpoints, official developer APIs, and HTTP status codes. While we strive to provide 100% accurate information:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-wise-body">
              <li><strong>Concurrent Registration:</strong> Another user may register a handle on a platform simultaneously before you complete registration.</li>
              <li><strong>Platform Reserved Handles:</strong> Platforms may block certain usernames (e.g., trademarks, brand names, administrative handles) from registration even if no public profile is currently active.</li>
              <li><strong>Bot-Shielded Networks:</strong> Platforms with strict anti-bot protections (e.g., Facebook, Instagram, LinkedIn, Reddit) require manual direct verification via the provided profile links.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              3. Permitted and Prohibited Use
            </h2>
            <p>You agree to use SocioCheck solely for lawful, legitimate handle auditing. You agree NOT to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Deploy automated scripts, bots, scrapers, or high-frequency polling mechanisms that overload our service or target networks.</li>
              <li>Attempt to reverse-engineer or disrupt SocioCheck’s API endpoints or server infrastructure.</li>
              <li>Use the tool for domain/username cyber-squatting, trademark infringement, or extortion.</li>
              <li>Circumvent rate limits, IP blocks, or access restrictions.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              4. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by applicable law, SocioCheck and its operators shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service, including the loss of a desired username or handle.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              5. Intellectual Property
            </h2>
            <p>
              The SocioCheck name, logo, custom code, interface design, Wise design system implementation, and algorithms are proprietary intellectual property. All rights not expressly granted are reserved.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3 pb-8">
            <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans">
              6. Governing Law & Modifications
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with standard commercial regulations. We reserve the right to revise these Terms at any time without prior individual notice.
            </p>
            <div className="p-4 bg-wise-canvas rounded-wise-lg border border-wise-ink/10 text-xs font-mono">
              <p>Legal Inquiries: <a href="mailto:legal@sociocheck.com" className="text-wise-ink font-bold underline">legal@sociocheck.com</a></p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};
