import React, { useRef, useEffect } from 'react';
import { Search, Loader2, X, Clipboard, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchBarProps {
  username: string;
  onChange: (val: string) => void;
  onCheck: () => void;
  onClear: () => void;
  isLoading: boolean;
  onQuickSelect?: (example: string) => void;
  onShowToast: (msg: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  username,
  onChange,
  onCheck,
  onClear,
  isLoading,
  onQuickSelect,
  onShowToast,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!isLoading && username.trim().length > 0) {
        onCheck();
      }
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const sanitized = text.replace(/^@+/, '').replace(/\s+/g, '').trim();
      if (sanitized) {
        onChange(sanitized);
        onShowToast('Pasted handle from clipboard');
        inputRef.current?.focus();
      }
    } catch {
      onShowToast('Clipboard access denied');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const clean = e.target.value.replace(/^@+/, '').replace(/\s+/g, '');
    onChange(clean);
  };

  const quickSamples = ['alex', 'design', 'founder', 'creator'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Sleek Minimalist Search Bar with Interactive Glow */}
      <div className="relative group bg-wise-canvas rounded-wise-xl p-2 sm:p-2.5 border border-wise-ink/10 shadow-[0_4px_28px_rgba(14,15,12,0.06)] hover:shadow-[0_8px_36px_rgba(159,232,112,0.14)] focus-within:shadow-[0_8px_40px_rgba(159,232,112,0.18)] focus-within:border-wise-primary-neutral/60 transition-all duration-300 flex flex-col sm:flex-row items-center gap-2 overflow-hidden">
        {/* Dynamic Scanning Laser Bar when Checking */}
        {isLoading && (
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-wise-primary to-transparent animate-scanbeam overflow-hidden" />
        )}

        {/* Input Field */}
        <div className="relative flex items-center w-full bg-wise-canvas-soft rounded-wise-lg border border-wise-ink/10 focus-within:border-wise-ink focus-within:bg-wise-canvas transition-all px-3 py-2 sm:py-2.5">
          <motion.span
            animate={{ scale: username ? [1, 1.15, 1] : 1 }}
            transition={{ duration: 0.2 }}
            className="pl-1 sm:pl-2 pr-1 text-wise-mute font-black text-xl sm:text-2xl select-none leading-none shrink-0"
          >
            @
          </motion.span>

          <input
            ref={inputRef}
            type="text"
            value={username}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="enter username..."
            maxLength={40}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            className="w-full min-w-0 bg-transparent text-lg sm:text-2xl font-black text-wise-ink placeholder:text-wise-mute/50 placeholder:font-normal focus:outline-none tracking-tight py-1"
          />

          {/* Quick Actions inside Input Box */}
          <div className="flex items-center gap-1.5 pr-1 shrink-0">
            <AnimatePresence mode="wait">
              {username.length > 0 ? (
                <motion.button
                  key="clear-btn"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={onClear}
                  className="p-1.5 text-wise-mute hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm transition-colors cursor-pointer"
                  title="Clear"
                >
                  <X size={18} />
                </motion.button>
              ) : (
                <motion.button
                  key="paste-btn"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={handlePaste}
                  className="hidden xs:flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-wise-body hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm border border-dashed border-wise-ink/20 transition-colors cursor-pointer"
                  title="Paste handle"
                >
                  <Clipboard size={12} />
                  <span>Paste</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Search Action Button with Tactile Spring */}
        <motion.button
          whileHover={!isLoading && username.trim().length > 0 ? { scale: 1.02 } : {}}
          whileTap={!isLoading && username.trim().length > 0 ? { scale: 0.97 } : {}}
          type="button"
          onClick={onCheck}
          disabled={isLoading || username.trim().length === 0}
          className={`w-full sm:w-auto h-[46px] sm:h-[54px] px-6 sm:px-7 rounded-wise-lg text-sm sm:text-base font-bold transition-all duration-150 select-none shrink-0 flex items-center justify-center gap-2 cursor-pointer ${
            isLoading || username.trim().length === 0
              ? 'bg-wise-canvas-soft text-wise-mute border border-wise-ink/10 cursor-not-allowed'
              : 'bg-wise-primary text-wise-on-primary hover:bg-wise-primary-active shadow-xs hover:shadow-[0_4px_16px_rgba(159,232,112,0.35)]'
          }`}
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin text-wise-ink" />
              <span>Checking...</span>
            </>
          ) : (
            <>
              <Search size={18} />
              <span>Check</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Floating Sample Chips */}
      {username.length === 0 && onQuickSelect && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.25 }}
          className="mt-3 flex items-center justify-center gap-2 text-xs flex-wrap"
        >
          <span className="text-wise-mute font-medium flex items-center gap-1">
            <Sparkles size={12} className="text-wise-positive" />
            Try:
          </span>
          {quickSamples.map((sample) => (
            <motion.button
              key={sample}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => onQuickSelect(sample)}
              className="px-2.5 py-0.5 rounded-wise-pill bg-wise-canvas hover:bg-wise-primary-pale hover:text-wise-positive-deep text-wise-body border border-wise-ink/10 transition-colors font-mono font-semibold cursor-pointer shadow-2xs"
            >
              @{sample}
            </motion.button>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default SearchBar;

