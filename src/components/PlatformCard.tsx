import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Copy,
  Check,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';
import type { ExtendedPlatformConfig } from '../constants/platforms';
import type { PlatformCheckResult } from '../types/platform';

interface PlatformCardProps {
  platform: ExtendedPlatformConfig;
  result?: PlatformCheckResult;
  username: string;
  isChecking: boolean;
  onShowToast: (msg: string) => void;
}

export const PlatformCard: React.FC<PlatformCardProps> = ({
  platform,
  result,
  username,
  isChecking,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);
  const Icon = platform.icon;

  const currentStatus = isChecking ? 'checking' : result?.status || 'idle';
  const cleanUsername = username.trim();
  const profileUrl = platform.profileUrl(cleanUsername || 'username');
  const claimUrl = result?.claimUrl || (platform.claimUrl ? platform.claimUrl(cleanUsername || 'username') : profileUrl);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      onShowToast(`Copied ${platform.name} profile URL`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast('Failed to copy');
    }
  };

  const getStatusBadge = () => {
    return (
      <AnimatePresence mode="wait">
        {currentStatus === 'checking' && (
          <motion.div
            key="checking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs font-semibold border border-wise-ink/10"
          >
            <Loader2 size={12} className="animate-spin text-wise-positive" />
            <span>Checking</span>
          </motion.div>
        )}

        {currentStatus === 'available' && (
          <motion.div
            key="available"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs font-bold border border-wise-positive-deep/20"
          >
            <CheckCircle2 size={13} className="text-wise-positive" />
            <span>Available</span>
          </motion.div>
        )}

        {currentStatus === 'taken' && (
          <motion.div
            key="taken"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs font-semibold border border-wise-ink/10"
          >
            <XCircle size={13} className="text-wise-mute" />
            <span>Registered</span>
          </motion.div>
        )}

        {currentStatus === 'invalid' && (
          <motion.div
            key="invalid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-negative-bg text-wise-canvas text-xs font-bold"
          >
            <AlertTriangle size={13} className="text-wise-warning" />
            <span>Invalid</span>
          </motion.div>
        )}

        {currentStatus === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="shrink-0 px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-mute text-xs font-semibold border border-wise-ink/10"
          >
            <span>Ready</span>
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col justify-between p-4 sm:p-5 lg:p-5.5 rounded-wise-xl bg-wise-canvas border transition-all duration-200 min-h-[216px] ${
        currentStatus === 'available'
          ? 'border-wise-positive-deep/30 shadow-xs hover:border-wise-positive-deep/60'
          : 'border-wise-ink/10 shadow-xs hover:border-wise-ink/25'
      }`}
    >
      <div>
        {/* Top Header: Platform Icon, Name, Category & Status Badge */}
        <div className="flex items-center justify-between gap-2.5 sm:gap-3 mb-3.5 sm:mb-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Platform Icon Box */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-wise-lg flex items-center justify-center shrink-0 bg-wise-canvas-soft border border-wise-ink/10 text-wise-ink group-hover:border-wise-ink/25 transition-colors">
              <Icon size={20} />
            </div>

            <div className="min-w-0">
              <h3 className="font-black text-wise-ink text-sm sm:text-base tracking-tight leading-snug font-sans truncate">
                {platform.name}
              </h3>
              <span className="text-[11px] sm:text-xs font-medium text-wise-mute capitalize block leading-tight mt-0.5">
                {platform.category}
              </span>
            </div>
          </div>

          {getStatusBadge()}
        </div>

        {/* Profile URL Preview Band */}
        <div className="mb-3.5">
          <div className="h-9 px-3 rounded-wise-md bg-wise-canvas-soft text-xs font-mono text-wise-body border border-wise-ink/5 group-hover:border-wise-ink/10 transition-colors flex items-center justify-between gap-2">
            <span className="truncate select-all" title={profileUrl}>
              {profileUrl.replace(/^https?:\/\//, '')}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="w-6 h-6 flex items-center justify-center text-wise-mute hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm transition-colors shrink-0 cursor-pointer"
              title="Copy URL"
              aria-label={`Copy ${platform.name} URL`}
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="copied"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.8 }}
                  >
                    <Check size={14} className="text-wise-positive" />
                  </motion.div>
                ) : (
                  <motion.div key="copy" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                    <Copy size={14} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* If invalid syntax, show warning message */}
        {currentStatus === 'invalid' && (
          <div className="mb-3 text-xs">
            <p className="text-wise-negative font-semibold">
              {result?.statusMessage || platform.rules.allowedCharsDescription || 'Does not match network rules.'}
            </p>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-wise-ink/10 flex flex-col gap-2">
        {currentStatus === 'available' ? (
          <a
            href={claimUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-10 flex items-center justify-center gap-2 px-4 rounded-wise-lg bg-wise-primary text-wise-on-primary text-xs sm:text-sm font-bold hover:bg-wise-primary-active active:scale-[0.98] transition-all shadow-xs"
          >
            <span>Claim handle</span>
            <ArrowUpRight size={15} />
          </a>
        ) : (
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-10 flex items-center justify-center gap-2 px-4 rounded-wise-lg bg-wise-canvas text-wise-ink text-xs sm:text-sm font-semibold border border-wise-ink/20 hover:bg-wise-canvas-soft hover:border-wise-ink/35 active:scale-[0.98] transition-all"
          >
            <span>Visit profile</span>
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </motion.div>
  );
};
