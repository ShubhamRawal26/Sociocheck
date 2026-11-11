import React, { useState } from 'react';
import { Copy, Check, Share2, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-wise-canvas rounded-wise-xl p-5 sm:p-6 border border-wise-ink/10 shadow-xs mb-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
        {/* Left: Checked Handle and Headline */}
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-wise-lg bg-[#0e0f0c] dark:bg-[#1a1b20] border border-transparent dark:border-white/10 text-wise-primary flex items-center justify-center font-black text-xl sm:text-2xl shrink-0 shadow-xs select-none">
            @
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-wise-ink tracking-tight font-sans truncate break-all">
                {username}
              </h3>
              <button
                type="button"
                onClick={handleCopyUser}
                className="p-1.5 text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft rounded-wise-sm transition-colors shrink-0 cursor-pointer"
                title="Copy handle"
                aria-label="Copy handle to clipboard"
              >
                <AnimatePresence mode="wait">
                  {copiedUsername ? (
                    <motion.div key="checked" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
                      <Check size={16} className="text-wise-positive" />
                    </motion.div>
                  ) : (
                    <motion.div key="copy" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                      <Copy size={16} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
            <p className="text-xs text-wise-mute font-medium mt-0.5">
              Audited across {counts.total} global networks with verified live APIs
            </p>
          </div>
        </div>

        {/* Center: Status Badges */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          {/* Positive Badge */}
          <div className="h-9 px-3.5 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs sm:text-sm font-semibold border border-wise-positive-deep/20 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-wise-positive shrink-0" />
            <span className="font-black text-sm sm:text-base">{counts.available}</span>
            <span>Available</span>
          </div>

          {/* Registered Badge */}
          <div className="h-9 px-3.5 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs sm:text-sm font-semibold border border-wise-ink/10 flex items-center gap-2">
            <XCircle size={15} className="text-wise-mute shrink-0" />
            <span className="font-black text-sm sm:text-base text-wise-ink">{counts.taken}</span>
            <span>Registered</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap sm:flex-nowrap w-full sm:w-auto shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-wise-ink/5">
          <button
            type="button"
            onClick={handleReportClick}
            className="flex-1 sm:flex-none h-10 px-5 rounded-wise-lg bg-wise-ink hover:bg-wise-ink/90 active:scale-[0.98] text-wise-canvas text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2"
          >
            {copiedReport ? <Check size={15} className="text-wise-primary shrink-0" /> : <Share2 size={15} className="shrink-0" />}
            <span>{copiedReport ? 'Report copied!' : 'Copy report'}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
