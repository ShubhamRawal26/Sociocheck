import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
    switch (currentStatus) {
      case 'checking':
        return (
          <div className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs font-semibold border border-wise-ink/10 animate-pulse">
            <Loader2 size={12} className="animate-spin text-wise-positive" />
            <span>Checking</span>
          </div>
        );

      case 'available':
        return (
          <div className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs font-bold border border-wise-primary-neutral/50">
            <CheckCircle2 size={13} className="text-wise-positive" />
            <span>Available</span>
          </div>
        );

      case 'taken':
        return (
          <div className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs font-semibold border border-wise-ink/10">
            <XCircle size={13} className="text-wise-mute" />
            <span>Registered</span>
          </div>
        );

      case 'invalid':
        return (
          <div className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-negative-bg text-wise-canvas text-xs font-bold">
            <AlertTriangle size={13} className="text-wise-warning" />
            <span>Invalid</span>
          </div>
        );

      case 'idle':
      default:
        return (
          <div className="shrink-0 px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-mute text-xs font-semibold border border-wise-ink/10">
            <span>Ready</span>
          </div>
        );
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className={`relative flex flex-col justify-between p-4 sm:p-5 lg:p-6 rounded-wise-xl bg-wise-canvas border transition-all duration-200 ${
        currentStatus === 'available'
          ? 'border-wise-primary-neutral shadow-[0_4px_16px_rgba(159,232,112,0.14)]'
          : 'border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.03)] hover:border-wise-ink/20'
      }`}
    >
      <div>
        {/* Top Header: Platform Icon, Name, Category & Status Badge */}
        <div className="flex items-center justify-between gap-2.5 sm:gap-3 mb-3.5 sm:mb-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Platform Icon Box */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-wise-lg flex items-center justify-center shrink-0 bg-wise-canvas-soft border border-wise-ink/10 text-wise-ink">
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
        <div className="mb-4">
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-wise-md bg-wise-canvas-soft text-xs font-mono text-wise-body border border-wise-ink/5">
            <span className="truncate select-all" title={profileUrl}>
              {profileUrl.replace(/^https?:\/\//, '')}
            </span>
            <button
              onClick={handleCopy}
              className="p-1 text-wise-mute hover:text-wise-ink hover:bg-wise-canvas rounded-wise-sm transition-colors shrink-0"
              title="Copy URL"
            >
              {copied ? <Check size={14} className="text-wise-positive" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* If invalid syntax, show warning message */}
        {currentStatus === 'invalid' && (
          <div className="mb-4 text-xs">
            <p className="text-wise-negative font-semibold">
              {result?.statusMessage || platform.rules.allowedCharsDescription || 'Does not match network rules.'}
            </p>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-wise-ink/10 flex flex-col gap-2">
        {/* Main Action Button */}
        {currentStatus === 'available' ? (
          <a
            href={claimUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-wise-xl bg-wise-primary text-wise-on-primary text-sm font-semibold hover:bg-wise-primary-active active:scale-[0.98] transition-all shadow-xs"
          >
            <span>Claim handle</span>
            <ArrowUpRight size={15} />
          </a>
        ) : (
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-wise-xl bg-wise-canvas text-wise-ink text-sm font-semibold border border-wise-ink/20 hover:bg-wise-canvas-soft active:scale-[0.98] transition-all"
          >
            <span>Visit profile</span>
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </motion.div>
  );
};
