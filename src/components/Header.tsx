import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onReset?: () => void;
  hasSearched?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onReset, hasSearched }) => {
  return (
    <header className="w-full pt-8 pb-6 border-b border-zinc-200/70 bg-white/60 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          {/* macOS Window Controls & Branding */}
          <div className="flex items-center gap-4">
            {/* Window Dots */}
            <div className="flex items-center gap-1.5 p-1 rounded-md bg-zinc-100/80 border border-zinc-200/60">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] border border-[#1aab29]" />
            </div>

            <div className="h-4 w-px bg-zinc-200" />

            {/* App Title */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={onReset}>
              <div className="w-8 h-8 rounded-xl bg-zinc-900 text-white flex items-center justify-center shadow-sm">
                <span className="font-bold text-sm tracking-tight">@</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-base font-semibold text-zinc-900 tracking-tight leading-none">
                    SocioCheck
                  </h1>
                  <span className="px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider bg-zinc-100 text-zinc-600 rounded border border-zinc-200/60 leading-none">
                    Pro
                  </span>
                </div>
                <p className="text-xs text-zinc-500 font-normal mt-0.5 leading-none">
                  Universal Social Username Checker
                </p>
              </div>
            </div>
          </div>

          {/* Right Status / Trust Badges */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-100/70 border border-zinc-200/60 text-xs text-zinc-600">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span className="font-medium">Strict Verification</span>
            </div>

            {hasSearched && (
              <button
                onClick={onReset}
                className="text-xs font-medium text-zinc-500 hover:text-zinc-900 px-2.5 py-1 rounded-lg hover:bg-zinc-100 transition-colors"
              >
                Reset
              </button>
            )}

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-900 text-white text-xs font-medium shadow-sm">
              <Sparkles size={13} className="text-amber-300" />
              <span>macOS Edition</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

