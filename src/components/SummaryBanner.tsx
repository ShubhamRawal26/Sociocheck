import React, { useState } from 'react';
import { Copy, Check, Sparkles, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SummaryBannerProps {
  username: string;
  counts: {
    total: number;
    available: number;
    taken: number;
    unableToVerify: number;
    invalid: number;
  };
  onExportReport: () => void;
  onCopyUsername: () => void;
  onOpenAvailableTabs?: () => void;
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
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#10b981', '#3b82f6', '#6366f1', '#f59e0b'],
    });
  };

  return (
    <div className="w-full bg-white/90 border border-zinc-200/80 rounded-2xl p-4 sm:p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] backdrop-blur-md mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Checked Handle and Quick Status */}
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-zinc-900 text-white flex items-center justify-center font-mono font-bold text-lg shadow-sm shrink-0">
            @
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-zinc-900 tracking-tight">
                {username}
              </span>
              <button
                onClick={handleCopyUser}
                className="p-1 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 rounded-lg transition-colors"
                title="Copy username"
              >
                {copiedUsername ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-500 mt-0.5">
              <span>Audited across {counts.total} global platforms</span>
            </div>
          </div>
        </div>

        {/* Middle: Metrics Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-semibold">{counts.available}</span>
            <span className="text-emerald-700">Available</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-100 border border-zinc-200 text-xs text-zinc-700">
            <span className="w-2 h-2 rounded-full bg-zinc-400" />
            <span className="font-semibold">{counts.taken}</span>
            <span className="text-zinc-500">Taken</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="font-semibold">{counts.unableToVerify}</span>
            <span className="text-amber-700">Verify Live</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {availableCount > 0 && (
            <button
              onClick={triggerConfetti}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-medium transition-colors border border-zinc-200/60"
              title="Celebrate"
            >
              <Sparkles size={14} className="text-amber-500" />
              <span>Celebrate</span>
            </button>
          )}

          <button
            onClick={onExportReport}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium transition-all shadow-sm active:scale-[0.98]"
          >
            <Share2 size={13} />
            <span>Copy Full Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};
