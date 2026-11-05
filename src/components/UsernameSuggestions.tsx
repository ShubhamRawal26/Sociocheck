import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface UsernameSuggestionsProps {
  currentUsername: string;
  onSelectSuggestion: (suggested: string) => void;
}

export const UsernameSuggestions: React.FC<UsernameSuggestionsProps> = ({
  currentUsername,
  onSelectSuggestion,
}) => {
  const base = currentUsername.trim().toLowerCase().replace(/[^a-z0-9]/g, '');

  if (!base || base.length < 2) return null;

  const suggestions = [
    `the${base}`,
    `get${base}`,
    `hey${base}`,
    `iam${base}`,
    `${base}hq`,
    `${base}dev`,
    `${base}app`,
    `${base}io`,
  ];

  return (
    <div className="w-full bg-white/70 border border-zinc-200/80 rounded-2xl p-4 sm:p-5 shadow-mac-card mb-8">
      <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-zinc-800 uppercase tracking-wider">
        <Sparkles size={14} className="text-amber-500" />
        <span>Alternative Handle Variations</span>
      </div>
      <p className="text-xs text-zinc-500 mb-3">
        Looking for alternatives? Click any variation to check availability across all platforms:
      </p>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSelectSuggestion(item)}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-mono text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100/80 hover:border-zinc-300 transition-all active:scale-[0.98]"
          >
            <span>@{item}</span>
            <ArrowRight size={12} className="text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-transform" />
          </button>
        ))}
      </div>
    </div>
  );
};

