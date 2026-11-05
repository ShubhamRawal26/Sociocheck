import React, { useState } from 'react';
import { Copy, Check, Sparkles, Share2 } from 'lucide-react';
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
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#10b981', '#3b82f6', '#6366f1', '#f59e0b'],
    });
  };

  return (
    <div className="w-full bg-white border border-zinc-200 rounded-2xl p-3.5 sm:p-4 shadow-sm mb-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        {/* Left: Checked Handle */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center font-mono font-bold text-base shadow-xs shrink-0">
            @
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base sm:text-lg text-zinc-900 tracking-tight truncate">
                {username}
              </span>
              <button
                onClick={handleCopyUser}
                className="p-1 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 rounded-lg transition-colors shrink-0"
                title="Copy username"
              >
                {copiedUsername ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
            <div className="text-[11px] text-zinc-400 leading-tight">
              Checked across {counts.total} networks
            </div>
          </div>
        </div>

        {/* Middle: Metrics Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="font-semibold">{counts.available}</span>
            <span className="text-emerald-700">Available</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-zinc-100 border border-zinc-200 text-xs text-zinc-700">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
            <span className="font-semibold">{counts.taken}</span>
            <span className="text-zinc-500">Taken</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          {availableCount > 0 && (
            <button
              onClick={triggerConfetti}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-medium transition-colors border border-zinc-200"
              title="Celebrate available handles"
            >
              <Sparkles size={12} className="text-amber-500" />
              <span>Celebrate</span>
            </button>
          )}

          <button
            onClick={onExportReport}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium transition-all shadow-xs active:scale-[0.98]"
          >
            <Share2 size={12} />
            <span>Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};
