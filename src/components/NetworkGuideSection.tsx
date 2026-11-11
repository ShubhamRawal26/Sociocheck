import React from 'react';
import { Globe2 } from 'lucide-react';
import { motion } from 'framer-motion';

const GUIDES = [
  {
    network: 'YouTube Handles',
    rules: '3–30 characters • Letters, numbers, hyphens, periods, underscores',
    tip: 'Your YouTube handle appears across Shorts, comments, and mentions. Consistent branding with your channel name improves discoverability in YouTube search.',
  },
  {
    network: 'Instagram Usernames',
    rules: '1–30 characters • Letters, numbers, periods, underscores',
    tip: 'Cannot end with a period or contain consecutive periods. Shorter handles with clean prefixes (e.g., @get, @iam) have higher conversion rates.',
  },
  {
    network: 'X (Twitter) Handles',
    rules: '4–15 characters • Letters, numbers, underscores only',
    tip: 'X has one of the strictest character limits (15 max). Avoid filler numbers and prioritize clean abbreviation when securing brand assets.',
  },
  {
    network: 'TikTok Usernames',
    rules: '2–24 characters • Letters, numbers, periods, underscores',
    tip: 'Can be changed once every 30 days. Match your TikTok username with your YouTube handle for seamless cross-platform creator promotion.',
  },
  {
    network: 'GitHub Profiles',
    rules: '1–39 characters • Alphanumeric, single hyphens only',
    tip: 'Cannot start or end with a hyphen, and consecutive hyphens are rejected. Essential for software developers and open-source brand reputation.',
  },
  {
    network: 'LinkedIn Member Public URLs',
    rules: '3–100 characters • Letters, numbers, hyphens only',
    tip: 'Custom public profile URLs rank on Google for personal name searches. Clean, un-hyphenated full names project maximum professional authority.',
  },
];

export const NetworkGuideSection: React.FC = () => {
  return (
    <section className="w-full max-w-4xl mx-auto py-12 sm:py-16 px-4 border-t border-wise-ink/5">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-8 sm:mb-10"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas border border-wise-ink/10 text-xs font-semibold text-wise-body mb-3 shadow-xs">
          <Globe2 size={13} className="text-wise-positive" />
          <span>Platform Standards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-wise-ink tracking-tight font-sans">
          Social Media Username Guidelines & Rules
        </h2>
        <p className="text-xs sm:text-sm text-wise-body max-w-xl mx-auto mt-2 font-normal leading-relaxed">
          Understanding network-specific character allowances and restrictions across global platforms.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {GUIDES.map((g, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ delay: idx * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="p-5 sm:p-6 rounded-wise-xl bg-wise-canvas border border-wise-ink/10 shadow-xs hover:border-wise-ink/25 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-wise-ink text-sm sm:text-base font-sans">{g.network}</h3>
              </div>
              <p className="text-[11px] font-mono font-semibold text-wise-positive-deep bg-wise-primary-pale border border-wise-positive-deep/15 px-2.5 py-1 rounded-wise-sm mb-3 inline-block self-start">
                {g.rules}
              </p>
              <p className="text-xs sm:text-[13px] text-wise-body leading-relaxed font-normal">{g.tip}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default NetworkGuideSection;
