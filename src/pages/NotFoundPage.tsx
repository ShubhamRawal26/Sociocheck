import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Compass, AlertCircle, Home, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/?u=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="max-w-xl w-full flex flex-col items-center"
      >
        {/* Error Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-wise-pill bg-wise-canvas border border-wise-ink/10 text-xs font-semibold text-wise-body mb-6 shadow-xs">
          <AlertCircle size={14} className="text-wise-warning-deep" />
          <span>Error 404 • Page Not Found</span>
        </div>

        {/* Big Bold Headline in Wise Display Typography */}
        <h1 className="text-6xl sm:text-8xl font-black text-wise-ink tracking-tight font-sans leading-none mb-4">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-black text-wise-ink tracking-tight font-sans mb-3">
          Handle or page does not exist.
        </h2>

        <p className="text-base text-wise-body max-w-md mx-auto mb-8 font-normal leading-relaxed">
          The link you followed may be broken, or the route has been removed. Check your handle availability or return home.
        </p>

        {/* Quick Check Input */}
        <form onSubmit={handleSearch} className="w-full max-w-md mb-8">
          <div className="relative flex items-center bg-wise-canvas rounded-wise-lg border border-wise-ink/15 focus-within:border-wise-ink transition-all p-1.5 shadow-xs">
            <span className="pl-3 pr-2 text-wise-mute font-bold">@</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Check a handle directly..."
              className="w-full bg-transparent text-sm font-semibold text-wise-ink placeholder:text-wise-mute focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-wise-md bg-wise-primary text-wise-on-primary text-xs font-bold hover:bg-wise-primary-active transition-colors shrink-0 flex items-center gap-1.5"
            >
              <Search size={13} />
              <span>Check</span>
            </button>
          </div>
        </form>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-wise-xl bg-wise-ink text-wise-canvas text-sm font-bold hover:bg-wise-ink/90 active:scale-95 transition-all shadow-xs"
          >
            <Home size={15} />
            <span>Return to Checker</span>
          </Link>

          <Link
            to="/about"
            className="flex items-center gap-2 px-5 py-2.5 rounded-wise-xl bg-wise-canvas text-wise-ink border border-wise-ink/15 text-sm font-semibold hover:bg-wise-canvas-soft active:scale-95 transition-all shadow-xs"
          >
            <Compass size={15} />
            <span>About SocioCheck</span>
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-wise-xl bg-wise-canvas text-wise-body border border-wise-ink/15 text-sm font-semibold hover:text-wise-ink hover:bg-wise-canvas-soft active:scale-95 transition-all shadow-xs"
          >
            <HelpCircle size={15} />
            <span>Help & Contact</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
