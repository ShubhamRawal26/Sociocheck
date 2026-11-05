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
} from 'lucide-react';
import type { ExtendedPlatformConfig } from '../constants/platforms';
import type { PlatformCheckResult, AvailabilityStatus } from '../types/platform';

interface PlatformCardProps {
  platform: ExtendedPlatformConfig;
  result?: PlatformCheckResult;
  username: string;
  isChecking: boolean;
  onManualStatusChange: (platformId: string, status: AvailabilityStatus) => void;
  onShowToast: (msg: string) => void;
}

export const PlatformCard: React.FC<PlatformCardProps> = ({
  platform,
  result,
  username,
  isChecking,
  onManualStatusChange,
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
      onShowToast(`Copied ${platform.name} link`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast('Failed to copy');
    }
  };

  const getStatusBadge = () => {
    switch (currentStatus) {
      case 'checking':
        return (
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600 text-[11px] font-medium border border-zinc-200 animate-pulse shrink-0">
            <Loader2 size={11} className="animate-spin text-zinc-500" />
            <span>Checking</span>
          </div>
        );

      case 'available':
        return (
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200 shrink-0 shadow-xs">
            <CheckCircle2 size={12} className="text-emerald-600" />
            <span>Available</span>
          </div>
        );

      case 'taken':
        return (
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-[11px] font-medium border border-zinc-200 shrink-0">
            <XCircle size={12} className="text-zinc-400" />
            <span>Taken</span>
          </div>
        );

      case 'invalid':
        return (
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200 shrink-0">
            <AlertTriangle size={11} className="text-rose-500" />
            <span>Invalid</span>
          </div>
        );

      case 'idle':
      default:
        return (
          <div className="px-2 py-0.5 rounded-full bg-zinc-50 text-zinc-400 text-[11px] font-normal border border-zinc-200/60 shrink-0">
            <span>Ready</span>
          </div>
        );
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className={`relative flex flex-col justify-between p-3.5 sm:p-4 rounded-2xl bg-white border transition-all duration-200 ${
        currentStatus === 'available'
          ? 'border-emerald-200/90 shadow-[0_2px_10px_rgba(16,185,129,0.06)] hover:border-emerald-300'
          : currentStatus === 'invalid'
          ? 'border-rose-200 shadow-xs hover:border-rose-300'
          : 'border-zinc-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:border-zinc-300 hover:shadow-sm'
      }`}
    >
      <div>
        {/* Header: Platform Logo, Name, Category & Status */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-zinc-200/80 shadow-xs"
              style={{ backgroundColor: '#ffffff', color: platform.accentColor }}
            >
              <Icon size={19} />
            </div>

            <div className="min-w-0">
              <h3 className="font-semibold text-zinc-900 text-xs sm:text-sm tracking-tight truncate leading-tight">
                {platform.name}
              </h3>
              <span className="text-[10px] text-zinc-400 capitalize block leading-tight mt-0.5">
                {platform.category}
              </span>
            </div>
          </div>

          {getStatusBadge()}
        </div>

        {/* Username Preview URL */}
        <div className="mb-2.5">
          <div className="flex items-center justify-between gap-1.5 px-2.5 py-1 rounded-xl bg-zinc-50 border border-zinc-200/70 text-[11px] font-mono text-zinc-600 group">
            <span className="truncate select-all" title={profileUrl}>
              {profileUrl.replace(/^https?:\/\//, '')}
            </span>
            <button
              onClick={handleCopy}
              className="p-1 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/50 rounded transition-colors shrink-0"
              title="Copy link"
            >
              {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
            </button>
          </div>
        </div>

        {/* Status description */}
        <div className="mb-3 text-[11px] min-h-[28px] flex items-center">
          {currentStatus === 'available' && (
            <p className="text-emerald-700 font-medium">
              Free to claim right now on {platform.name}.
            </p>
          )}

          {currentStatus === 'taken' && (
            <p className="text-zinc-500 font-normal">
              An account with this handle is already registered.
            </p>
          )}

          {currentStatus === 'invalid' && (
            <p className="text-rose-600 font-medium">
              {result?.statusMessage || 'Username breaks platform format rules.'}
            </p>
          )}

          {currentStatus === 'checking' && (
            <p className="text-zinc-400 italic">Verifying availability...</p>
          )}

          {currentStatus === 'idle' && (
            <p className="text-zinc-400">
              {platform.rules.allowedCharsDescription}
            </p>
          )}
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="pt-2.5 border-t border-zinc-100 flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          {currentStatus === 'available' ? (
            <a
              href={claimUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 active:scale-[0.99] transition-all shadow-xs"
            >
              <span>Claim Handle</span>
              <ExternalLink size={12} />
            </a>
          ) : (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl bg-zinc-100 text-zinc-700 text-xs font-medium hover:bg-zinc-200 hover:text-zinc-900 active:scale-[0.99] transition-all"
            >
              <span>Visit Profile</span>
              <ExternalLink size={12} />
            </a>
          )}
        </div>

        {/* Manual quick toggle for users who want to mark custom state */}
        <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-0.5 px-0.5">
          <span>Override:</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                onManualStatusChange(platform.id, 'available');
                onShowToast(`Marked ${platform.name} as Available`);
              }}
              className={`px-1.5 py-0.5 rounded transition-colors ${
                currentStatus === 'available'
                  ? 'bg-emerald-100 text-emerald-800 font-semibold'
                  : 'hover:bg-zinc-100 text-zinc-500'
              }`}
            >
              Available
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => {
                onManualStatusChange(platform.id, 'taken');
                onShowToast(`Marked ${platform.name} as Taken`);
              }}
              className={`px-1.5 py-0.5 rounded transition-colors ${
                currentStatus === 'taken'
                  ? 'bg-zinc-200 text-zinc-800 font-semibold'
                  : 'hover:bg-zinc-100 text-zinc-500'
              }`}
            >
              Taken
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
