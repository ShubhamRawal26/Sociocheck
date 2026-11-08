import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function applyTheme(isDark: boolean) {
  if (typeof window === 'undefined') return;

  const root = document.documentElement;
  const body = document.body;

  if (isDark) {
    root.classList.add('dark');
    if (body) body.classList.add('dark');
    root.setAttribute('data-theme', 'dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    if (body) body.classList.remove('dark');
    root.setAttribute('data-theme', 'light');
    root.style.colorScheme = 'light';
  }
}

// Custom Sun Icon matching the requested screenshot (dotted orange radiating sun)
const SunSliderIcon: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#f97316"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <circle cx="12" cy="12" r="4.2" />
    <line x1="12" y1="1.5" x2="12" y2="3.8" />
    <line x1="12" y1="20.2" x2="12" y2="22.5" />
    <line x1="4.2" y1="4.2" x2="5.8" y2="5.8" />
    <line x1="18.2" y1="18.2" x2="19.8" y2="19.8" />
    <line x1="1.5" y1="12" x2="3.8" y2="12" />
    <line x1="20.2" y1="12" x2="22.5" y2="12" />
    <line x1="4.2" y1="19.8" x2="5.8" y2="18.2" />
    <line x1="18.2" y1="5.8" x2="19.8" y2="4.2" />
  </svg>
);

// Custom Moon Icon matching the requested screenshot (lavender/blue crescent)
const MoonSliderIcon: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#8da2fb"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sociocheck-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Keep DOM and localStorage in sync
  useEffect(() => {
    applyTheme(isDark);
    localStorage.setItem('sociocheck-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Listen to OS theme changes if user hasn't explicitly chosen
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      const saved = localStorage.getItem('sociocheck-theme');
      if (!saved) {
        setIsDark(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleToggle = () => {
    setIsDark((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      className={`relative inline-flex items-center w-[58px] h-[32px] p-[3px] rounded-full cursor-pointer select-none transition-colors duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-wise-primary ${
        isDark
          ? 'bg-[#33353b] border border-[#44464e]'
          : 'bg-[#dedede] border border-[#cfcfcf]'
      }`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Sliding Thumb Circle with Spring Animation */}
      <motion.div
        layout
        transition={{
          type: 'spring',
          stiffness: 600,
          damping: 32,
        }}
        className={`w-[26px] h-[26px] rounded-full flex items-center justify-center shrink-0 ${
          isDark
            ? 'ml-auto bg-[#1b1c20] shadow-[0_2px_4px_rgba(0,0,0,0.5)] border border-white/5'
            : 'mr-auto bg-white shadow-[0_2px_4px_rgba(0,0,0,0.14)] border border-black/5'
        }`}
      >
        {isDark ? <MoonSliderIcon /> : <SunSliderIcon />}
      </motion.div>
    </button>
  );
};
