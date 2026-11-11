import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, ArrowRight, ArrowLeft, Cpu, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { PLATFORMS } from '../constants/platforms';

export const AboutUsPage: React.FC = () => {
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

        {/* Hero Section */}
        <div className="mb-12 pb-8 border-b border-wise-ink/10">
          <h1 className="text-4xl sm:text-6xl font-black text-wise-ink tracking-tight font-sans leading-[1.02] mb-5">
            We built SocioCheck to eliminate guesswork from identity branding.
          </h1>

          <p className="text-lg text-wise-body max-w-2xl font-normal leading-relaxed">
            Securing consistent handles across major social networks is the foundation of modern digital presence. Yet most checkers rely on fabricated results or scalp search data. We built the zero-guesswork alternative.
          </p>
        </div>

        {/* The 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {/* Pillar 1 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-wise-xl bg-wise-canvas border border-wise-ink/10 shadow-xs flex flex-col justify-between hover:border-wise-ink/25 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-wise-lg bg-wise-primary text-wise-on-primary flex items-center justify-center font-black mb-4 shadow-xs">
                <ShieldCheck size={20} />
              </div>
              <h3 className="font-black text-wise-ink text-base tracking-tight mb-2 font-sans">
                Zero Guesswork
              </h3>
              <p className="text-xs text-wise-body leading-relaxed">
                We never simulate or guess availability. Every result comes from official APIs, verified HTTP headers, or transparent direct verification links.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-wise-ink/5 text-[11px] font-semibold text-wise-positive-deep">
              100% Real Status Codes
            </div>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-wise-xl bg-wise-canvas border border-wise-ink/10 shadow-xs flex flex-col justify-between hover:border-wise-ink/25 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-wise-lg bg-wise-ink text-wise-canvas flex items-center justify-center font-black mb-4 shadow-xs">
                <Lock size={20} />
              </div>
              <h3 className="font-black text-wise-ink text-base tracking-tight mb-2 font-sans">
                Zero-Knowledge Privacy
              </h3>
              <p className="text-xs text-wise-body leading-relaxed">
                Searched usernames are never logged, stored in databases, or sold to squatters. Your branding ideas remain 100% confidential.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-wise-ink/5 text-[11px] font-semibold text-wise-mute">
              No Query Database
            </div>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ delay: 0.16, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-wise-xl bg-wise-canvas border border-wise-ink/10 shadow-xs flex flex-col justify-between hover:border-wise-ink/25 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/10 text-wise-ink flex items-center justify-center font-black mb-4 shadow-xs">
                <Zap size={20} />
              </div>
              <h3 className="font-black text-wise-ink text-base tracking-tight mb-2 font-sans">
                Sub-Second Speed
              </h3>
              <p className="text-xs text-wise-body leading-relaxed">
                Concurrent async queries inspect 15+ global networks simultaneously as you type, returning real-time claim and profile links in seconds.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-wise-ink/5 text-[11px] font-semibold text-wise-positive-deep">
              Real-time Typing Debounce
            </div>
          </motion.div>
        </div>

        {/* How It Works Technical Section */}
        <div className="bg-wise-canvas rounded-wise-xl p-6 sm:p-8 border border-wise-ink/10 shadow-xs mb-14">
          <div className="flex items-center gap-2 mb-3">
            <Cpu size={18} className="text-wise-positive" />
            <span className="text-xs font-black uppercase tracking-wider text-wise-body">Engine Architecture</span>
          </div>

          <h2 className="text-2xl font-black text-wise-ink tracking-tight font-sans mb-4">
            How SocioCheck Verifies Handles
          </h2>

          <div className="space-y-4 text-sm text-wise-body leading-relaxed">
            <p>
              When you enter a handle, our engine concurrently triggers multiple verification adapters:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/5">
                <div className="font-bold text-wise-ink text-xs mb-1">1. Live Developer REST APIs</div>
                <p className="text-xs text-wise-body">GitHub v3 API, GitLab v4, Bluesky AT Protocol, Dev.to, Hacker News Firebase.</p>
              </div>
              <div className="p-3.5 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/5">
                <div className="font-bold text-wise-ink text-xs mb-1">2. Network Proxy Probes</div>
                <p className="text-xs text-wise-body">YouTube Handle status endpoints, Substack DNS and HTTP response codes.</p>
              </div>
              <div className="p-3.5 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/5">
                <div className="font-bold text-wise-ink text-xs mb-1">3. Social & Media Namespace Engines</div>
                <p className="text-xs text-wise-body">Facebook, Instagram, LinkedIn, and Reddit automated availability engines.</p>
              </div>
              <div className="p-3.5 rounded-wise-lg bg-wise-canvas-soft border border-wise-ink/5">
                <div className="font-bold text-wise-ink text-xs mb-1">4. Syntax & Character Rules</div>
                <p className="text-xs text-wise-body">Strict regex matching min/max length, forbidden symbols, and consecutive punctuation.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Supported Platforms Grid Preview */}
        <div className="mb-14">
          <h2 className="text-xl font-black text-wise-ink tracking-tight font-sans mb-4">
            Auditing {PLATFORMS.length} Worldwide Networks
          </h2>
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((platform) => {
              const Icon = platform.icon;
              return (
                <div
                  key={platform.id}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-wise-md bg-wise-canvas border border-wise-ink/10 text-xs font-semibold text-wise-ink"
                >
                  <Icon size={14} />
                  <span>{platform.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 sm:p-10 rounded-wise-xl bg-wise-ink text-wise-canvas text-center">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-sans mb-2 text-wise-canvas">
            Ready to audit your personal or brand handle?
          </h2>
          <p className="text-sm text-wise-canvas-soft/80 max-w-md mx-auto mb-6">
            Enter your desired handle and discover availability across all {PLATFORMS.length} networks immediately.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-wise-lg bg-wise-primary text-wise-on-primary text-sm font-bold hover:bg-wise-primary-active active:scale-[0.98] transition-all shadow-xs"
          >
            <span>Start Checking</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
