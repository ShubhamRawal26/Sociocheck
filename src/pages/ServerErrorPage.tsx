import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RefreshCw, Home, ShieldCheck, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServerErrorPageProps {
  error?: Error | null;
  resetErrorBoundary?: () => void;
}

export const ServerErrorPage: React.FC<ServerErrorPageProps> = ({ error, resetErrorBoundary }) => {
  const handleReload = () => {
    if (resetErrorBoundary) {
      resetErrorBoundary();
    } else {
      window.location.reload();
    }
  };

  const incidentId = React.useMemo(() => {
    return 'SC-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="max-w-xl w-full flex flex-col items-center"
      >
        {/* Error Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-wise-pill bg-wise-negative-bg/20 border border-wise-negative/30 text-xs font-semibold text-wise-negative mb-6 shadow-xs">
          <AlertTriangle size={14} className="text-wise-negative" />
          <span>Error 500 • System Failure</span>
        </div>

        {/* Big Bold Headline in Wise Display Typography */}
        <h1 className="text-6xl sm:text-8xl font-black text-wise-ink tracking-tight font-sans leading-none mb-4">
          500
        </h1>

        <h2 className="text-2xl sm:text-3xl font-black text-wise-ink tracking-tight font-sans mb-3">
          Something went wrong on our side.
        </h2>

        <p className="text-base text-wise-body max-w-md mx-auto mb-8 font-normal leading-relaxed">
          Our real-time verification gateway encountered an unexpected exception. Your handle query was not stored.
        </p>

        {/* Diagnostic Box */}
        <div className="w-full bg-wise-canvas rounded-wise-xl p-5 border border-wise-ink/10 text-left mb-8 shadow-xs">
          <div className="flex items-center justify-between mb-3 text-xs border-b border-wise-ink/10 pb-2">
            <span className="font-bold text-wise-ink uppercase tracking-wider">Diagnostic Details</span>
            <span className="font-mono text-wise-mute">Incident ID: {incidentId}</span>
          </div>

          <div className="space-y-1.5 font-mono text-xs text-wise-body">
            <div className="flex items-center justify-between">
              <span className="text-wise-mute">Gateway Status:</span>
              <span className="text-wise-positive font-semibold flex items-center gap-1">
                <ShieldCheck size={13} /> Operational
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-wise-mute">Client Environment:</span>
              <span>{typeof navigator !== 'undefined' ? navigator.userAgent.split(' ')[0] : 'Web Client'}</span>
            </div>
            {error && (
              <div className="pt-2 text-[11px] text-wise-negative overflow-x-auto whitespace-pre-wrap">
                {error.message || 'Unknown runtime error'}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReload}
            className="flex items-center gap-2 px-5 py-2.5 rounded-wise-xl bg-wise-primary text-wise-on-primary text-sm font-bold hover:bg-wise-primary-active active:scale-95 transition-all shadow-xs cursor-pointer"
          >
            <RefreshCw size={15} />
            <span>Try Again</span>
          </button>

          <Link
            to="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-wise-xl bg-wise-ink text-wise-canvas text-sm font-bold hover:bg-wise-ink/90 active:scale-95 transition-all shadow-xs"
          >
            <Home size={15} />
            <span>Return to Checker</span>
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-wise-xl bg-wise-canvas text-wise-ink border border-wise-ink/15 text-sm font-semibold hover:bg-wise-canvas-soft active:scale-95 transition-all shadow-xs"
          >
            <Mail size={15} />
            <span>Contact Support</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
