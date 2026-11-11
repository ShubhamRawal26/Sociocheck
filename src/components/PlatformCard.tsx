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
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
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
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: [0.8, 1.08, 1] }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25, type: 'spring', stiffness: 450, damping: 20 }}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs font-bold border border-wise-primary-neutral/60 shadow-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-wise-positive opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-wise-positive"></span>
            </span>
            <CheckCircle2 size={13} className="text-wise-positive" />
            <span>Available</span>
          </motion.div>
        )}

        {currentStatus === 'taken' && (
          <motion.div
            key="taken"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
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
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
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
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
      transition={{ duration: 0.22 }}
      className={`group relative flex flex-col justify-between p-4 sm:p-5 lg:p-6 rounded-wise-xl bg-wise-canvas border transition-all duration-300 ${
        currentStatus === 'available'
          ? 'border-wise-primary-neutral shadow-[0_4px_20px_rgba(159,232,112,0.18)] hover:shadow-[0_8px_30px_rgba(159,232,112,0.28)]'
          : 'border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.03)] hover:shadow-[0_6px_20px_rgba(14,15,12,0.07)] hover:border-wise-ink/20'
      }`}
    >
      <div>
        {/* Top Header: Platform Icon, Name, Category & Status Badge */}
        <div className="flex items-center justify-between gap-2.5 sm:gap-3 mb-3.5 sm:mb-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Platform Icon Box with Hover Bounce */}
            <motion.div
              whileHover={{ rotate: [-2, 2, -1, 0], scale: 1.08 }}
              transition={{ duration: 0.3 }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-wise-lg flex items-center justify-center shrink-0 bg-wise-canvas-soft border border-wise-ink/10 text-wise-ink group-hover:border-wise-ink/25 transition-colors"
            >
              <Icon size={20} />
            </motion.div>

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
        <div className="mb-4">
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-wise-md bg-wise-canvas-soft text-xs font-mono text-wise-body border border-wise-ink/5 group-hover:border-wise-ink/10 transition-colors">
            <span className="truncate select-all" title={profileUrl}>
              {profileUrl.replace(/^https?:\/\//, '')}
            </span>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleCopy}
              className="p-1 text-wise-mute hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm transition-colors shrink-0 cursor-pointer"
              title="Copy URL"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="copied"
                    initial={{ scale: 0.7 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.7 }}
                  >
                    <Check size={14} className="text-wise-positive" />
                  </motion.div>
                ) : (
                  <motion.div key="copy" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                    <Copy size={14} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* If invalid syntax, show warning message */}
        {currentStatus === 'invalid' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-xs"
          >
            <p className="text-wise-negative font-semibold">
              {result?.statusMessage || platform.rules.allowedCharsDescription || 'Does not match network rules.'}
            </p>
          </motion.div>
        )}
      </div>

      {/* Action Footer with Spring Tactile Buttons */}
      <div className="pt-3 border-t border-wise-ink/10 flex flex-col gap-2">
        {currentStatus === 'available' ? (
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            href={claimUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-wise-xl bg-wise-primary text-wise-on-primary text-sm font-semibold hover:bg-wise-primary-active shadow-xs hover:shadow-[0_4px_16px_rgba(159,232,112,0.35)] transition-all"
          >
            <span>Claim handle</span>
            <ArrowUpRight size={15} />
          </motion.a>
        ) : (
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-wise-xl bg-wise-canvas text-wise-ink text-sm font-semibold border border-wise-ink/20 hover:bg-wise-canvas-soft hover:border-wise-ink/35 transition-all"
          >
            <span>Visit profile</span>
            <ExternalLink size={14} />
          </motion.a>
        )}
      </div>
    </motion.div>
  );
};
