import React, { useState } from 'react';
import { Copy, Check, Share2, CheckCircle2, XCircle, PartyPopper } from 'lucide-react';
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

  const handleCopyUser = () => {
    onCopyUsername();
    setCopiedUsername(true);
    setTimeout(() => setCopiedUsername(false), 2000);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#9fe870', '#2ead4b', '#cdffad', '#0e0f0c'],
    });
  };

  return (
    <div className="w-full bg-wise-canvas rounded-wise-xl p-4 sm:p-7 border border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.04)] mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5">
        {/* Left: Checked Handle and Headline */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-wise-xl bg-[#0e0f0c] dark:bg-[#1f2127] border border-transparent dark:border-white/10 text-wise-primary flex items-center justify-center font-black text-xl sm:text-2xl shrink-0 shadow-xs">
            @
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-wise-ink tracking-tight font-sans truncate break-all">
                {username}
              </h3>
              <button
                onClick={handleCopyUser}
                className="p-1.5 text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft rounded-wise-sm transition-colors shrink-0"
                title="Copy handle"
              >
                {copiedUsername ? (
                  <Check size={16} className="text-wise-positive" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>
            <p className="text-xs text-wise-mute font-medium mt-0.5">
              Audited across {counts.total} global networks with verified live APIs
            </p>
          </div>
        </div>

        {/* Center: Wise Status Badges */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          {/* Positive Badge */}
          <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs sm:text-sm font-semibold border border-wise-primary-neutral/40">
            <CheckCircle2 size={15} className="text-wise-positive shrink-0" />
            <span className="font-black text-sm sm:text-base">{counts.available}</span>
            <span>Available</span>
          </div>

          {/* Registered Badge */}
          <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs sm:text-sm font-semibold border border-wise-ink/10">
            <XCircle size={15} className="text-wise-mute shrink-0" />
            <span className="font-black text-sm sm:text-base text-wise-ink">{counts.taken}</span>
            <span>Registered</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap sm:flex-nowrap w-full sm:w-auto shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-wise-ink/5">
          {availableCount > 0 && (
            <button
              onClick={triggerConfetti}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-wise-xl bg-wise-canvas-soft hover:bg-wise-primary-pale text-wise-ink hover:text-wise-positive-deep text-xs sm:text-sm font-semibold transition-colors border border-wise-ink/10"
              title="Celebrate handle availability"
            >
              <PartyPopper size={15} className="text-wise-positive shrink-0" />
              <span>Celebrate</span>
            </button>
          )}

          <button
            onClick={onExportReport}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-wise-xl bg-wise-ink hover:bg-wise-ink/90 text-wise-canvas text-xs sm:text-sm font-semibold transition-all active:scale-[0.98]"
          >
            <Share2 size={15} className="shrink-0" />
            <span>Copy report</span>
          </button>
        </div>
      </div>
    </div>
  );
};
