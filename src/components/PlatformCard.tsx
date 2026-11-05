import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Copy,
  Check,
  CheckCircle2,
  XCircle,
  HelpCircle,
  AlertTriangle,
  Loader2,
  ShieldAlert,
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
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-medium border border-zinc-200 animate-pulse">
            <Loader2 size={12} className="animate-spin text-zinc-500" />
            <span>Checking</span>
          </div>
        );

      case 'available':
        return (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200/80 shadow-xs">
            <CheckCircle2 size={13} className="text-emerald-600" />
            <span>Available</span>
          </div>
        );

      case 'taken':
        return (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium border border-zinc-200">
            <XCircle size={13} className="text-zinc-500" />
            <span>Taken</span>
          </div>
        );

      case 'unable_to_verify':
        return (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-medium border border-amber-200/80">
            <HelpCircle size={13} className="text-amber-600" />
            <span>Verify Live</span>
          </div>
        );

      case 'invalid':
        return (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200">
            <AlertTriangle size={13} className="text-rose-500" />
            <span>Invalid Format</span>
          </div>
        );

      case 'idle':
      default:
        return (
          <div className="px-2.5 py-1 rounded-full bg-zinc-50 text-zinc-400 text-xs font-normal border border-zinc-200/60">
            <span>Ready</span>
          </div>
        );
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white/95 border transition-all duration-200 ${
        currentStatus === 'available'
          ? 'border-emerald-200 shadow-[0_2px_12px_rgba(16,185,129,0.06)] hover:border-emerald-300 hover:shadow-mac-hover'
          : currentStatus === 'invalid'
          ? 'border-rose-200 shadow-sm hover:border-rose-300'
          : 'border-zinc-200/90 shadow-mac-card hover:border-zinc-300 hover:shadow-mac-hover'
      }`}
    >
      {/* Top Header: Platform Brand Icon, Name, Category & Status Badge */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            {/* Platform Icon */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-zinc-200/70 shadow-xs transition-transform group-hover:scale-105"
              style={{ backgroundColor: '#ffffff', color: platform.accentColor }}
            >
              <Icon size={22} />
            </div>

            {/* Platform Details */}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-zinc-900 text-sm tracking-tight leading-none">
                  {platform.name}
                </h3>
              </div>
              <span className="text-[11px] text-zinc-400 capitalize font-normal block mt-1 leading-none">
                {platform.category}
              </span>
            </div>
          </div>

          {/* Status Badge */}
          {getStatusBadge()}
        </div>

        {/* Username Preview URL */}
        <div className="mb-3.5">
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-zinc-50/80 border border-zinc-150 text-xs font-mono text-zinc-600 group">
            <span className="truncate select-all" title={profileUrl}>
              {profileUrl.replace(/^https?:\/\//, '')}
            </span>
            <button
              onClick={handleCopy}
              className="p-1 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/50 rounded transition-colors shrink-0"
              title="Copy link"
            >
              {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
            </button>
          </div>
        </div>

        {/* Detailed Status Explanation / Context */}
        <div className="mb-4 text-xs min-h-[32px]">
          {currentStatus === 'available' && (
            <p className="text-emerald-700 font-medium flex items-center gap-1.5">
              <span>Handle is available. Claim it before someone else does!</span>
            </p>
          )}

          {currentStatus === 'taken' && (
            <p className="text-zinc-500 font-normal">
              An account with this handle currently exists on {platform.name}.
            </p>
          )}

          {currentStatus === 'unable_to_verify' && (
            <div className="space-y-1">
              <p className="text-zinc-600 font-normal flex items-start gap-1">
                <ShieldAlert size={13} className="text-amber-500 mt-0.5 shrink-0" />
                <span>CORS & anti-bot shield prevents client check.</span>
              </p>
              <p className="text-[11px] text-zinc-400">
                Click below to verify profile directly in 1 click.
              </p>
            </div>
          )}

          {currentStatus === 'invalid' && (
            <p className="text-rose-600 font-medium">
              {result?.statusMessage || 'Username does not meet platform restrictions.'}
            </p>
          )}

          {currentStatus === 'checking' && (
            <p className="text-zinc-400 italic">Querying availability status...</p>
          )}

          {currentStatus === 'idle' && (
            <p className="text-zinc-400">
              {platform.rules.allowedCharsDescription}
            </p>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-zinc-150/80 flex flex-col gap-2">
        {/* Main Action Button */}
        {currentStatus === 'available' && (
          <a
            href={claimUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 active:scale-[0.99] transition-all shadow-xs"
          >
            <span>Claim Handle</span>
            <ExternalLink size={13} />
          </a>
        )}

        {currentStatus === 'taken' && (
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-zinc-100 text-zinc-700 text-xs font-medium hover:bg-zinc-200/80 hover:text-zinc-900 active:scale-[0.99] transition-all"
          >
            <span>Visit Profile</span>
            <ExternalLink size={13} />
          </a>
        )}

        {currentStatus === 'unable_to_verify' && (
          <div className="space-y-1.5">
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600 active:scale-[0.99] transition-all shadow-xs"
            >
              <span>Verify on {platform.name}</span>
              <ExternalLink size={13} />
            </a>

            {/* Manual user tagging to correct report */}
            <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 px-1">
              <span>Set result:</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onManualStatusChange(platform.id, 'available');
                    onShowToast(`Marked ${platform.name} as Available`);
                  }}
                  className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors font-medium"
                >
                  Available
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onManualStatusChange(platform.id, 'taken');
                    onShowToast(`Marked ${platform.name} as Taken`);
                  }}
                  className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border border-zinc-200 transition-colors font-medium"
                >
                  Taken
                </button>
              </div>
            </div>
          </div>
        )}

        {currentStatus === 'invalid' && (
          <div className="py-1 px-2 rounded-lg bg-zinc-50 text-[11px] text-zinc-500 font-mono text-center">
            {platform.rules.minLength}–{platform.rules.maxLength} chars allowed
          </div>
        )}

        {currentStatus === 'idle' && (
          <div className="flex items-center justify-between text-[11px] text-zinc-400">
            <span>Limit: {platform.rules.minLength}–{platform.rules.maxLength} chars</span>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-600 flex items-center gap-0.5 transition-colors"
            >
              <span>Preview</span>
              <ExternalLink size={11} />
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
};
