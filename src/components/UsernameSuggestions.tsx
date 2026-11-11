import React from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full bg-wise-canvas rounded-wise-xl p-5 sm:p-6 border border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.04)] mb-6"
    >
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb size={16} className="text-wise-positive" />
        <h4 className="text-sm font-black text-wise-ink uppercase tracking-wider font-sans">
          Recommended Variations
        </h4>
      </div>
      <p className="text-xs text-wise-body mb-3 font-normal">
        Looking for alternatives? Click any variation to check availability across all platforms:
      </p>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((item, idx) => (
          <motion.button
            key={item}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.03, duration: 0.2 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => onSelectSuggestion(item)}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-wise-md bg-wise-canvas-soft hover:bg-wise-primary hover:text-wise-on-primary text-wise-ink text-xs font-semibold transition-colors border border-wise-ink/5 cursor-pointer shadow-2xs"
          >
            <span>@{item}</span>
            <ArrowRight size={13} className="text-wise-mute group-hover:text-wise-on-primary group-hover:translate-x-1 transition-transform duration-150" />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};
