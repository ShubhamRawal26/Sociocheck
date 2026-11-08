import React, { useRef, useEffect } from 'react';
import { Search, Loader2, X, Clipboard, ArrowRight, Sparkles } from 'lucide-react';

interface SearchBarProps {
  username: string;
  onChange: (val: string) => void;
  onCheck: () => void;
  onClear: () => void;
  isLoading: boolean;
  onQuickSelect: (example: string) => void;
  onShowToast: (msg: string) => void;
}

const EXAMPLE_USERNAMES = ['alex', 'torvalds', 'pixel', 'creator', 'nordic', 'venture'];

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

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Wise Style Interactive Card (currency-converter-card style) */}
      <div className="bg-wise-canvas rounded-wise-xl p-5 sm:p-7 border border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.04)]">
        {/* Card Header Label */}
        <div className="flex items-center justify-between mb-3 text-xs font-semibold text-wise-body uppercase tracking-wider">
          <span>Check Handle Availability</span>
          {isLoading ? (
            <div className="flex items-center gap-1.5 text-wise-positive-deep font-semibold">
              <Loader2 size={13} className="animate-spin text-wise-positive" />
              <span>Querying networks...</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-wise-mute">
              <Sparkles size={12} className="text-wise-positive" />
              <span>Live search as you type</span>
            </div>
          )}
        </div>

        {/* Big Interactive Input Band */}
        <div className="relative flex items-center bg-wise-canvas-soft rounded-wise-lg border border-wise-ink/10 focus-within:border-wise-ink focus-within:bg-wise-canvas transition-all p-2 sm:p-3 mb-4">
          {/* @ Sign */}
          <span className="pl-2 sm:pl-3 pr-1 text-wise-mute font-black text-2xl sm:text-3xl select-none leading-none">
            @
          </span>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={username}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="type your handle (e.g. alex)"
            maxLength={50}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            className="w-full min-w-0 bg-transparent text-xl sm:text-2xl font-black text-wise-ink placeholder:text-wise-mute placeholder:font-normal focus:outline-none tracking-tight py-1"
          />

          {/* Quick Actions inside Input Box */}
          <div className="flex items-center gap-1.5 pr-1 shrink-0">
            {username.length > 0 && (
              <>
                <span className="hidden sm:inline-block text-xs font-mono text-wise-body bg-wise-canvas px-2 py-0.5 rounded-wise-sm border border-wise-ink/10 select-none">
                  {username.length} chars
                </span>
                <button
                  type="button"
                  onClick={onClear}
                  className="p-1.5 text-wise-mute hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm transition-colors"
                  title="Clear"
                >
                  <X size={16} />
                </button>
              </>
            )}

            {!username && (
              <button
                type="button"
                onClick={handlePaste}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-wise-body hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm border border-dashed border-wise-ink/20 transition-colors"
                title="Paste handle"
              >
                <Clipboard size={12} />
                <span>Paste</span>
              </button>
            )}
          </div>
        </div>

        {/* Primary CTA Row — Signature Wise Lime Green Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          {/* Quick Sample Handles */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-wise-mute">Popular:</span>
            {EXAMPLE_USERNAMES.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => onQuickSelect(name)}
                className="px-2.5 py-1 rounded-wise-pill bg-wise-canvas-soft hover:bg-wise-primary-pale hover:text-wise-positive-deep text-wise-ink text-xs font-semibold transition-colors border border-wise-ink/5"
              >
                @{name}
              </button>
            ))}
          </div>

          {/* Wise button-primary: #9fe870 with #0e0f0c text, 24px radius */}
          <button
            type="button"
            onClick={onCheck}
            disabled={isLoading || username.trim().length === 0}
            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-wise-xl text-base font-semibold transition-all duration-150 select-none shrink-0 ${
              isLoading || username.trim().length === 0
                ? 'bg-wise-canvas-soft text-wise-mute cursor-not-allowed border border-wise-ink/10'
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
                <span>Check availability</span>
                <ArrowRight size={16} className="hidden sm:inline" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
