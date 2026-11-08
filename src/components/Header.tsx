import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, RotateCcw } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onReset?: () => void;
  hasSearched?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onReset, hasSearched }) => {
  const location = useLocation();

  return (
    <header className="w-full bg-wise-canvas border-b border-wise-ink/10 sticky top-0 z-40 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo with Link to Home */}
        <Link
          to="/"
          onClick={onReset}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          {/* Logo mark with Wise primary green accent */}
          <div className="w-9 h-9 rounded-wise-md bg-[#0e0f0c] dark:bg-[#1c1d22] border border-transparent dark:border-white/10 flex items-center justify-center relative overflow-hidden transition-transform group-hover:scale-105 shadow-xs">
            <span className="font-black text-wise-primary text-base tracking-tighter leading-none">
              @
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-wise-ink tracking-tight font-sans">
              sociocheck
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold text-wise-body uppercase tracking-wider">
              / global
            </span>
          </div>
        </Link>

        {/* Center / Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 text-xs font-semibold">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-wise-pill transition-colors ${
              location.pathname === '/'
                ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                : 'text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
            }`}
          >
            Checker
          </Link>
          <Link
            to="/about"
            className={`px-3 py-1.5 rounded-wise-pill transition-colors ${
              location.pathname === '/about'
                ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                : 'text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
            }`}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`px-3 py-1.5 rounded-wise-pill transition-colors ${
              location.pathname === '/contact'
                ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                : 'text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
            }`}
          >
            Contact
          </Link>
          <Link
            to="/privacy"
            className={`px-3 py-1.5 rounded-wise-pill transition-colors ${
              location.pathname === '/privacy'
                ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                : 'text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
            }`}
          >
            Privacy
          </Link>
        </nav>

        {/* Right side navigation & status badges */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden xs:flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs font-semibold">
            <Globe size={13} className="text-wise-positive-deep shrink-0" />
            <span>15 networks live</span>
          </div>

          {hasSearched && location.pathname === '/' && onReset && (
            <button
              onClick={onReset}
              className="flex items-center gap-1 px-3 py-1 text-xs font-semibold text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft rounded-wise-pill transition-colors cursor-pointer"
              title="Reset query"
            >
              <RotateCcw size={12} />
              <span className="hidden xs:inline">Reset</span>
            </button>
          )}

          {/* Theme Slider Toggle */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
