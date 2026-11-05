import React, { useRef, useEffect } from 'react';
import { Search, Loader2, X, Clipboard, CornerDownLeft } from 'lucide-react';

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

  // Auto focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading && username.trim().length > 0) {
      e.preventDefault();
      onCheck();
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const sanitized = text.replace(/^@/, '').trim();
      if (sanitized) {
        onChange(sanitized);
        onShowToast('Pasted from clipboard');
        inputRef.current?.focus();
      }
    } catch {
      onShowToast('Clipboard access denied');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Strip leading @ and any whitespace
    const clean = e.target.value.replace(/^@+/, '').replace(/\s+/g, '');
    onChange(clean);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 mb-6">
      {/* Search Input Box */}
      <div className="relative group">
        <div className="relative flex items-center bg-white rounded-2xl border border-zinc-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.04)] focus-within:shadow-[0_8px_30px_rgba(0,0,0,0.08)] focus-within:border-zinc-400 transition-all duration-200 p-2 sm:p-2.5">
          {/* @ Prefix Icon */}
          <div className="pl-3 pr-2 text-zinc-400 font-mono font-medium text-xl select-none flex items-center">
            @
          </div>

          {/* Main Input */}
          <input
            ref={inputRef}
            type="text"
            value={username}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="enter username (e.g. alex, studio, dev)"
            maxLength={50}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            className="w-full bg-transparent text-lg sm:text-xl font-medium text-zinc-900 placeholder:text-zinc-400 placeholder:font-normal focus:outline-none tracking-tight py-2"
          />

          {/* Character Counter & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 pr-1">
            {username.length > 0 && (
              <>
                <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline-block px-1.5 py-0.5 rounded bg-zinc-100 select-none">
                  {username.length} char{username.length !== 1 ? 's' : ''}
                </span>

                <button
                  type="button"
                  onClick={onClear}
                  className="p-1.5 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors"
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
                className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 rounded-lg border border-dashed border-zinc-200 transition-colors"
                title="Paste from clipboard"
              >
                <Clipboard size={12} />
                <span>Paste</span>
              </button>
            )}

            {/* Primary Button */}
            <button
              type="button"
              onClick={onCheck}
              disabled={isLoading || username.trim().length === 0}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 select-none shadow-sm ${
                isLoading || username.trim().length === 0
                  ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200/50'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800 active:scale-[0.98] shadow-zinc-900/10'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <>
                  <Search size={16} />
                  <span>Check Availability</span>
                  <span className="hidden md:inline-flex items-center ml-0.5 px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-300 font-mono">
                    <CornerDownLeft size={10} className="mr-0.5" /> Enter
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Suggestions Helper */}
      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 px-2 text-xs text-zinc-500">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-zinc-400">Try handle:</span>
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

        <div className="hidden sm:flex items-center gap-1 text-[11px] text-zinc-400">
          <span>Real-time platform constraints & live checks</span>
        </div>
      </div>
    </div>
  );
};
