import React, { useRef, useEffect } from 'react';
import { Search, Loader2, X, Clipboard } from 'lucide-react';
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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Sleek Minimalist Search Bar */}
      <div className="relative bg-wise-canvas rounded-wise-xl p-2 sm:p-2.5 border border-wise-ink/10 shadow-xs hover:border-wise-ink/25 focus-within:border-wise-ink focus-within:shadow-sm transition-all duration-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5">
        {/* Input Field Container */}
        <div className="relative flex items-center flex-1 w-full h-[50px] sm:h-[54px] bg-wise-canvas-soft rounded-wise-lg border border-wise-ink/10 focus-within:border-wise-ink focus-within:bg-wise-canvas transition-colors px-3 sm:px-3.5">
          <span className="pl-0.5 sm:pl-1 pr-1.5 text-wise-mute/80 font-black text-xl sm:text-2xl select-none leading-none shrink-0">
            @
          </span>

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
            className="w-full min-w-0 bg-transparent text-lg sm:text-2xl font-black text-wise-ink placeholder:text-wise-mute/45 placeholder:font-normal focus:outline-none tracking-tight py-1 h-full"
          />

          {/* Quick Actions inside Input Box */}
          <div className="flex items-center gap-1.5 pr-0.5 shrink-0">
            <AnimatePresence mode="wait">
              {username.length > 0 ? (
                <button
                  key="clear-btn"
                  type="button"
                  onClick={onClear}
                  className="p-1.5 text-wise-mute hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm transition-colors cursor-pointer"
                  title="Clear"
                  aria-label="Clear username"
                >
                  <X size={18} />
                </button>
              ) : (
                <button
                  key="paste-btn"
                  type="button"
                  onClick={handlePaste}
                  className="hidden xs:flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-wise-body hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm border border-dashed border-wise-ink/20 transition-colors cursor-pointer"
                  title="Paste handle"
                  aria-label="Paste from clipboard"
                >
                  <Clipboard size={12} />
                  <span>Paste</span>
                </button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Search Action Button */}
        <button
          type="button"
          onClick={onCheck}
          disabled={isLoading || username.trim().length === 0}
          className={`w-full sm:w-auto h-[50px] sm:h-[54px] px-6 sm:px-8 rounded-wise-lg text-sm sm:text-base font-bold transition-all duration-150 select-none shrink-0 flex items-center justify-center gap-2 cursor-pointer ${
            isLoading || username.trim().length === 0
              ? 'bg-wise-canvas-soft text-wise-mute border border-wise-ink/10 cursor-not-allowed'
              : 'bg-wise-primary text-wise-on-primary hover:bg-wise-primary-active active:scale-[0.98] shadow-xs'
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
        </button>
      </div>

      {/* Floating Sample Chips */}
      {username.length === 0 && onQuickSelect && (
        <div className="mt-3.5 flex items-center justify-center gap-2 text-xs flex-wrap">
          <span className="text-wise-mute font-medium text-xs">Try:</span>
          {quickSamples.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => onQuickSelect(sample)}
              className="h-7 px-3 flex items-center rounded-wise-pill bg-wise-canvas hover:bg-wise-primary-pale hover:text-wise-positive-deep text-wise-body border border-wise-ink/10 transition-colors font-mono font-semibold cursor-pointer shadow-2xs text-xs active:scale-[0.97]"
            >
              @{sample}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default SearchBar;

