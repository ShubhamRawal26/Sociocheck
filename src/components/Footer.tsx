import React from 'react';
import { Link } from 'react-router-dom';

interface FooterProps {
  onOpenCookiePreferences?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCookiePreferences }) => {
  return (
    <footer className="w-full bg-[#0e0f0c] dark:bg-[#090a0d] text-[#e8ebe6] dark:text-[#a5a8a1] pt-14 pb-10 px-6 sm:px-12 mt-auto border-t border-[#0e0f0c] dark:border-white/10 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-white/10">
          {/* Brand Column (2 cols wide on large screens) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-wise-md bg-white dark:bg-[#1a1b20] border border-transparent dark:border-white/10 flex items-center justify-center text-[#0e0f0c] dark:text-[#9fe870] font-black text-lg">
                @
              </div>
              <span className="font-black text-white text-xl tracking-tight">SocioCheck</span>
            </div>

            <p className="text-xs text-[#a0a29d] dark:text-zinc-400 max-w-sm leading-relaxed font-normal">
              The universal social username availability verification engine. Zero guesswork, live verified status codes, and zero search data retention.
            </p>

            {/* Live Operational Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-wise-pill bg-white/5 border border-white/10 text-xs font-semibold text-white">
              <span className="w-2 h-2 rounded-full bg-[#9fe870] animate-pulse" />
              <span>All 15 Networks Operational</span>
            </div>
          </div>

          {/* Col 1: Product */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white mb-3.5">
              Product
            </h4>
            <ul className="space-y-2.5 text-xs text-[#a0a29d] dark:text-zinc-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Universal Checker
                </Link>
              </li>
              <li>
                <Link to="/?u=creator" className="hover:text-white transition-colors">
                  YouTube & Video Handles
                </Link>
              </li>
              <li>
                <Link to="/?u=venture" className="hover:text-white transition-colors">
                  Social & Professional Handles
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  API & Verification Logic
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Company */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white mb-3.5">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-[#a0a29d] dark:text-zinc-400">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/500" className="hover:text-white transition-colors">
                  System Health & SLA
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Privacy */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white mb-3.5">
              Legal & Privacy
            </h4>
            <ul className="space-y-2.5 text-xs text-[#a0a29d] dark:text-zinc-400">
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              {onOpenCookiePreferences && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenCookiePreferences}
                    className="hover:text-white transition-colors cursor-pointer text-left text-xs text-[#9fe870]"
                  >
                    Cookie Preferences
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-[#787a74] dark:text-zinc-500 leading-relaxed">
          <p className="max-w-2xl">
            <strong>Disclaimer:</strong> SocioCheck is an independent availability check utility. YouTube, Facebook, Instagram, LinkedIn, X, Reddit, and all other referenced brands are registered trademarks of their respective owners. SocioCheck is not affiliated with or endorsed by these platforms.
          </p>
          <div className="shrink-0 font-mono text-xs text-[#a0a29d]">
            © {new Date().getFullYear()} SocioCheck Inc.
          </div>
        </div>
      </div>
    </footer>
  );
};
