import React, { useState, useEffect } from 'react';
import { RotateCcw, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onReset?: () => void;
  hasSearched?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onReset, hasSearched }) => {
  const [pathname, setPathname] = useState('/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPathname(window.location.pathname);

      const handleScroll = () => {
        setScrolled(window.scrollY > 12);
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <header
      className={`w-full sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-wise-canvas/85 backdrop-blur-md border-b border-wise-ink/15 shadow-[0_2px_12px_rgba(14,15,12,0.04)]'
          : 'bg-wise-canvas border-b border-wise-ink/10'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo with Link to Home */}
        <a
          href="/"
          onClick={() => {
            if (onReset) onReset();
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none group shrink-0"
        >
          {/* Logo mark with Wise primary green accent */}
          <motion.div
            whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
            transition={{ duration: 0.25 }}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-wise-md bg-[#0e0f0c] dark:bg-[#1c1d22] border border-transparent dark:border-white/10 flex items-center justify-center relative overflow-hidden shadow-xs"
          >
            <span className="font-black text-wise-primary text-sm sm:text-base tracking-tighter leading-none">
              @
            </span>
          </motion.div>

          <div className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-lg sm:text-xl font-black text-wise-ink tracking-tight font-sans">
              sociocheck
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold text-wise-body uppercase tracking-wider">
              / global
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 text-xs font-semibold">
          <a
            href="/"
            className={`px-3 py-1.5 rounded-wise-pill transition-all ${
              pathname === '/' || pathname === ''
                ? 'bg-wise-canvas-soft text-wise-ink font-bold shadow-2xs'
                : 'text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
            }`}
          >
            Checker
          </a>
          <a
            href="/about"
            className={`px-3 py-1.5 rounded-wise-pill transition-all ${
              pathname.includes('/about')
                ? 'bg-wise-canvas-soft text-wise-ink font-bold shadow-2xs'
                : 'text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
            }`}
          >
            About
          </a>
          <a
            href="/contact"
            className={`px-3 py-1.5 rounded-wise-pill transition-all ${
              pathname.includes('/contact')
                ? 'bg-wise-canvas-soft text-wise-ink font-bold shadow-2xs'
                : 'text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
            }`}
          >
            Contact
          </a>
          <a
            href="/privacy"
            className={`px-3 py-1.5 rounded-wise-pill transition-all ${
              pathname.includes('/privacy')
                ? 'bg-wise-canvas-soft text-wise-ink font-bold shadow-2xs'
                : 'text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
            }`}
          >
            Privacy
          </a>
        </nav>

        {/* Right side navigation & status badges */}
        <div className="flex items-center gap-2 sm:gap-3">
          {hasSearched && onReset && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={onReset}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1 text-xs font-semibold text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft rounded-wise-pill transition-colors cursor-pointer shrink-0"
              title="Reset query"
            >
              <RotateCcw size={12} className="transition-transform group-hover:-rotate-90 duration-200" />
              <span className="hidden xs:inline">Reset</span>
            </motion.button>
          )}

          {/* Theme Slider Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Dropdown Anchor */}
          <div className="relative md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-1.5 rounded-wise-md text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft transition-colors focus:outline-none flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>

            {/* Framer Motion Animated Dropdown */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <>
                  {/* Backdrop */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-40 bg-black/20 backdrop-blur-2xs"
                    onClick={() => setMobileMenuOpen(false)}
                  />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: -8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: -8 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute right-0 top-full mt-2 w-52 rounded-wise-xl bg-wise-canvas border border-wise-ink/10 shadow-2xl p-1.5 z-50 origin-top-right"
                  >
                    <a
                      href="/"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center px-3 py-2 rounded-wise-lg text-sm font-semibold transition-colors ${
                        pathname === '/'
                          ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                          : 'text-wise-body hover:bg-wise-canvas-soft hover:text-wise-ink'
                      }`}
                    >
                      Checker
                    </a>
                    <a
                      href="/about"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center px-3 py-2 rounded-wise-lg text-sm font-semibold transition-colors ${
                        pathname.includes('/about')
                          ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                          : 'text-wise-body hover:bg-wise-canvas-soft hover:text-wise-ink'
                      }`}
                    >
                      About
                    </a>
                    <a
                      href="/contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center px-3 py-2 rounded-wise-lg text-sm font-semibold transition-colors ${
                        pathname.includes('/contact')
                          ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                          : 'text-wise-body hover:bg-wise-canvas-soft hover:text-wise-ink'
                      }`}
                    >
                      Contact
                    </a>

                    <div className="my-1 border-t border-wise-ink/5" />

                    <a
                      href="/privacy"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center px-3 py-1.5 rounded-wise-lg text-xs font-semibold transition-colors ${
                        pathname.includes('/privacy')
                          ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                          : 'text-wise-mute hover:bg-wise-canvas-soft hover:text-wise-ink'
                      }`}
                    >
                      Privacy Policy
                    </a>
                    <a
                      href="/terms"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center px-3 py-1.5 rounded-wise-lg text-xs font-semibold transition-colors ${
                        pathname.includes('/terms')
                          ? 'bg-wise-canvas-soft text-wise-ink font-bold'
                          : 'text-wise-mute hover:bg-wise-canvas-soft hover:text-wise-ink'
                      }`}
                    >
                      Terms of Service
                    </a>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};
