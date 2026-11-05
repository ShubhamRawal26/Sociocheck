import React, { useRef, useEffect } from 'react';
import { Search, Loader2, X, Clipboard, CornerDownLeft, Sparkles } from 'lucide-react';

interface SearchBarProps {
  username: string;
  onChange: (val: string) => void;
  onCheck: () => void;
  onClear: () => void;
  isLoading: boolean;
  onQuickSelect: (example: string) => void;
  onShowToast: (msg: string) => void;
}

const EXAMPLE_USERNAMES = ['alex', 'torvalds', 'pixel', 'creator', 'cyberpunk', 'venture'];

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
    <div className="w-full max-w-2xl mx-auto mt-4 sm:mt-6 mb-5">
      {/* Search Input Box */}
      <div className="relative group">
        <div className="relative flex items-center bg-white rounded-2xl border border-zinc-200 shadow-[0_2px_12px_rgba(0,0,0,0.04)] focus-within:shadow-[0_6px_24px_rgba(0,0,0,0.08)] focus-within:border-zinc-400 transition-all duration-200 p-1.5 sm:p-2">
          {/* @ Prefix Icon */}
          <div className="pl-2.5 sm:pl-3 pr-1 sm:pr-2 text-zinc-400 font-mono font-medium text-lg sm:text-xl select-none flex items-center shrink-0">
            @
          </div>

          {/* Main Input */}
          <input
            ref={inputRef}
            type="text"
            value={username}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="type username to auto-check..."
            maxLength={50}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            className="w-full min-w-0 bg-transparent text-base sm:text-lg font-medium text-zinc-900 placeholder:text-zinc-400 placeholder:font-normal focus:outline-none tracking-tight py-1.5 sm:py-2"
          />

          {/* Character counter & Live Auto-Search Spinner */}
          <div className="flex items-center gap-1 sm:gap-2 pr-1 shrink-0">
            {isLoading && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium border border-emerald-200 animate-pulse">
                <Loader2 size={12} className="animate-spin" />
                <span className="hidden xs:inline">Checking</span>
              </div>
            )}

            {username.length > 0 && (
              <>
                <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline-block px-1.5 py-0.5 rounded bg-zinc-100 select-none">
                  {username.length}c
                </span>

                <button
                  type="button"
                  onClick={onClear}
                  className="p-1 sm:p-1.5 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 rounded-lg transition-colors"
                  title="Clear handle"
                >
                  <X size={15} />
                </button>
              </>
            )}

            {!username && (
              <button
                type="button"
                onClick={handlePaste}
                className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 rounded-lg border border-dashed border-zinc-200 transition-colors"
                title="Paste from clipboard"
              >
                <Clipboard size={12} />
                <span>Paste</span>
              </button>
            )}

            {/* Primary Action Button */}
            <button
              type="button"
              onClick={onCheck}
              disabled={isLoading || username.trim().length === 0}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 select-none shrink-0 ${
                isLoading || username.trim().length === 0
                  ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200/50'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800 active:scale-[0.98] shadow-sm'
              }`}
            >
              <Search size={14} className="sm:size-4 shrink-0" />
              <span>Check</span>
              <span className="hidden md:inline-flex items-center ml-0.5 px-1 py-0.2 rounded bg-zinc-800 text-[10px] text-zinc-300 font-mono">
                <CornerDownLeft size={9} className="mr-0.5" /> ↵
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Auto-Search Hint & Quick Example Handles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-2.5 px-1 text-xs text-zinc-500">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-zinc-400 text-[11px]">Quick try:</span>
          {EXAMPLE_USERNAMES.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => onQuickSelect(name)}
              className="px-2 py-0.5 rounded-md bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:border-zinc-300 hover:bg-zinc-50 transition-all font-mono text-[11px]"
            >
              @{name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
          <Sparkles size={12} />
          <span>Automatic live search as you type</span>
        </div>
      </div>
    </div>
  );
};
