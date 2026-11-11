import React, { useState } from 'react';
import { Copy, Check, Share2, CheckCircle2, XCircle, PartyPopper } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface SummaryBannerProps {
  username: string;
  counts: {
    total: number;
    available: number;
    taken: number;
    invalid: number;
  };
  onExportReport: () => void;
  onCopyUsername: () => void;
  availableCount: number;
}

export const SummaryBanner: React.FC<SummaryBannerProps> = ({
  username,
  counts,
  onExportReport,
  onCopyUsername,
  availableCount,
}) => {
  const [copiedUsername, setCopiedUsername] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);

  const handleCopyUser = () => {
    onCopyUsername();
    setCopiedUsername(true);
    setTimeout(() => setCopiedUsername(false), 2000);
  };

  const handleReportClick = () => {
    onExportReport();
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2000);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 75,
      spread: 75,
      origin: { y: 0.62 },
      colors: ['#9fe870', '#2ead4b', '#cdffad', '#0e0f0c', '#ffffff'],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, type: 'spring', stiffness: 350, damping: 25 }}
      className="w-full bg-wise-canvas rounded-wise-xl p-4 sm:p-7 border border-wise-ink/10 shadow-[0_4px_20px_rgba(14,15,12,0.05)] mb-6 overflow-hidden relative"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5 relative z-10">
        {/* Left: Checked Handle and Headline */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <motion.div
            whileHover={{ scale: 1.08, rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.3 }}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-wise-xl bg-[#0e0f0c] dark:bg-[#1f2127] border border-transparent dark:border-white/10 text-wise-primary flex items-center justify-center font-black text-xl sm:text-2xl shrink-0 shadow-xs cursor-default"
          >
            @
          </motion.div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-wise-ink tracking-tight font-sans truncate break-all">
                {username}
              </h3>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.85 }}
                onClick={handleCopyUser}
                className="p-1.5 text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft rounded-wise-sm transition-colors shrink-0 cursor-pointer"
                title="Copy handle"
              >
                <AnimatePresence mode="wait">
                  {copiedUsername ? (
                    <motion.div key="checked" initial={{ scale: 0.7 }} animate={{ scale: 1 }}>
                      <Check size={16} className="text-wise-positive" />
                    </motion.div>
                  ) : (
                    <motion.div key="copy" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                      <Copy size={16} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
            <p className="text-xs text-wise-mute font-medium mt-0.5">
              Audited across {counts.total} global networks with verified live APIs
            </p>
          </div>
        </div>

        {/* Center: Wise Status Badges */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          {/* Positive Badge */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs sm:text-sm font-semibold border border-wise-primary-neutral/50 shadow-xs"
          >
            <CheckCircle2 size={15} className="text-wise-positive shrink-0" />
            <span className="font-black text-sm sm:text-base">{counts.available}</span>
            <span>Available</span>
          </motion.div>

          {/* Registered Badge */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs sm:text-sm font-semibold border border-wise-ink/10"
          >
            <XCircle size={15} className="text-wise-mute shrink-0" />
            <span className="font-black text-sm sm:text-base text-wise-ink">{counts.taken}</span>
            <span>Registered</span>
          </motion.div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap sm:flex-nowrap w-full sm:w-auto shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-wise-ink/5">
          {availableCount > 0 && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={triggerConfetti}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-wise-xl bg-wise-canvas-soft hover:bg-wise-primary-pale text-wise-ink hover:text-wise-positive-deep text-xs sm:text-sm font-semibold transition-colors border border-wise-ink/10 cursor-pointer group"
              title="Celebrate handle availability"
            >
              <PartyPopper size={15} className="text-wise-positive shrink-0 group-hover:rotate-12 transition-transform duration-200" />
              <span>Celebrate</span>
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleReportClick}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-wise-xl bg-wise-ink hover:bg-wise-ink/90 text-wise-canvas text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer"
          >
            {copiedReport ? <Check size={15} className="text-wise-primary shrink-0" /> : <Share2 size={15} className="shrink-0" />}
            <span>{copiedReport ? 'Report copied!' : 'Copy report'}</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
