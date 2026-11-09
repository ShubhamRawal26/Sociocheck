import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { RotateCcw, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onReset?: () => void;
  hasSearched?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onReset, hasSearched }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="w-full bg-wise-canvas border-b border-wise-ink/10 sticky top-0 z-40 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo with Link to Home */}
        <Link
          to="/"
          onClick={() => {
            if (onReset) onReset();
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none group shrink-0"
        >
          {/* Logo mark with Wise primary green accent */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-wise-md bg-[#0e0f0c] dark:bg-[#1c1d22] border border-transparent dark:border-white/10 flex items-center justify-center relative overflow-hidden transition-transform group-hover:scale-105 shadow-xs">
            <span className="font-black text-wise-primary text-sm sm:text-base tracking-tighter leading-none">
              @
            </span>
          </div>

          <div className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-lg sm:text-xl font-black text-wise-ink tracking-tight font-sans">
              socialhandlecheck
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold text-wise-body uppercase tracking-wider">
              / global
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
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
        <div className="flex items-center gap-2 sm:gap-3">
          {hasSearched && location.pathname === '/' && onReset && (
            <button
              onClick={onReset}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1 text-xs font-semibold text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft rounded-wise-pill transition-colors cursor-pointer shrink-0"
              title="Reset query"
            >
              <RotateCcw size={12} />
              <span className="hidden xs:inline">Reset</span>
            </button>
          )}

          {/* Theme Slider Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Dropdown Anchor */}
          <div className="relative md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-1.5 rounded-wise-md text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft transition-colors focus:outline-none flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Standard Popover Dropdown (never covers or stretches the header) */}
            {mobileMenuOpen && (
              <>
                {/* Backdrop to dismiss on outside click */}
                <div
                  className="fixed inset-0 z-40 bg-black/20"
                  onClick={() => setMobileMenuOpen(false)}
                />

                <div className="absolute right-0 top-full mt-2 w-52 rounded-wise-xl bg-wise-canvas border border-wise-ink/10 shadow-xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center px-3 py-2 rounded-wise-lg text-sm font-semibold transition-colors ${
                      location.pathname === '/'
                        ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                        : 'text-wise-body hover:bg-wise-canvas-soft hover:text-wise-ink'
                    }`}
                  >
                    Checker
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center px-3 py-2 rounded-wise-lg text-sm font-semibold transition-colors ${
                      location.pathname === '/about'
                        ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                        : 'text-wise-body hover:bg-wise-canvas-soft hover:text-wise-ink'
                    }`}
                  >
                    About
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center px-3 py-2 rounded-wise-lg text-sm font-semibold transition-colors ${
                      location.pathname === '/contact'
                        ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                        : 'text-wise-body hover:bg-wise-canvas-soft hover:text-wise-ink'
                    }`}
                  >
                    Contact
                  </Link>

                  <div className="my-1 border-t border-wise-ink/5" />

                  <Link
                    to="/privacy"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center px-3 py-1.5 rounded-wise-lg text-xs font-semibold transition-colors ${
                      location.pathname === '/privacy'
                        ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                        : 'text-wise-mute hover:bg-wise-canvas-soft hover:text-wise-ink'
                    }`}
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/terms"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center px-3 py-1.5 rounded-wise-lg text-xs font-semibold transition-colors ${
                      location.pathname === '/terms'
                        ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                        : 'text-wise-mute hover:bg-wise-canvas-soft hover:text-wise-ink'
                    }`}
                  >
                    Terms of Service
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
