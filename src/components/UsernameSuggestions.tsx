import React from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';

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
    `${base}global`,
  ];

  return (
    <div className="w-full bg-wise-canvas rounded-wise-xl p-5 sm:p-6 border border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.04)] mb-6">
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb size={16} className="text-wise-positive" />
        <h4 className="text-sm font-black text-wise-ink uppercase tracking-wider font-sans">
          Recommended Variations
        </h4>
      </div>
      <p className="text-xs text-wise-body mb-3 font-normal">
        Looking for alternatives? Click any variation to check availability across all 15 networks:
      </p>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSelectSuggestion(item)}
            className="group flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill bg-wise-canvas-soft hover:bg-wise-primary hover:text-wise-on-primary text-wise-ink text-xs font-semibold transition-all border border-wise-ink/5"
          >
            <span>@{item}</span>
            <ArrowRight size={13} className="text-wise-mute group-hover:text-wise-on-primary group-hover:translate-x-0.5 transition-transform" />
          </button>
        ))}
      </div>
    </div>
  );
};
