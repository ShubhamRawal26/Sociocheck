import React, { useState } from 'react';
import { Copy, Check, Sparkles, Share2, CheckCircle2, XCircle, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SummaryBannerProps {
  username: string;
  counts: {
    total: number;
    available: number;
    taken: number;
    shieldProtected: number;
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
    <div className="w-full bg-wise-canvas rounded-wise-xl p-5 sm:p-7 border border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.04)] mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Left: Checked Handle and Headline */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-wise-xl bg-[#0e0f0c] dark:bg-[#1f2127] border border-transparent dark:border-white/10 text-wise-primary flex items-center justify-center font-black text-2xl shrink-0 shadow-xs">
            @
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-2xl sm:text-3xl font-black text-wise-ink tracking-tight font-sans">
                {username}
              </h3>
              <button
                onClick={handleCopyUser}
                className="p-1.5 text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft rounded-wise-sm transition-colors"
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
              Audited across {counts.total} global networks with verified APIs
            </p>
          </div>
        </div>

        {/* Center: Wise Status Badges */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Positive Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-sm font-semibold border border-wise-primary-neutral/40">
            <CheckCircle2 size={15} className="text-wise-positive" />
            <span className="font-black text-base">{counts.available}</span>
            <span>Available</span>
          </div>

          {/* Registered Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-sm font-semibold border border-wise-ink/10">
            <XCircle size={15} className="text-wise-mute" />
            <span className="font-black text-base text-wise-ink">{counts.taken}</span>
            <span>Registered</span>
          </div>

          {/* Direct Check / Bot Shield */}
          {counts.shieldProtected > 0 && (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-wise-pill bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-sm font-semibold border border-amber-200 dark:border-amber-800/60">
              <ShieldAlert size={15} className="text-amber-600 dark:text-amber-400" />
              <span className="font-black text-base">{counts.shieldProtected}</span>
              <span>Direct Check</span>
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {availableCount > 0 && (
            <button
              onClick={triggerConfetti}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-wise-xl bg-wise-canvas-soft hover:bg-wise-primary-pale text-wise-ink hover:text-wise-positive-deep text-sm font-semibold transition-colors border border-wise-ink/10"
              title="Celebrate handle availability"
            >
              <Sparkles size={15} className="text-wise-positive" />
              <span>Celebrate</span>
            </button>
          )}

          <button
            onClick={onExportReport}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-wise-xl bg-wise-ink hover:bg-wise-ink/90 text-wise-canvas text-sm font-semibold transition-all active:scale-[0.98]"
          >
            <Share2 size={15} />
            <span>Copy report</span>
          </button>
        </div>
      </div>
    </div>
  );
};
