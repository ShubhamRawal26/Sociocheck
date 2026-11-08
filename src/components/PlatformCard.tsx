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
  ShieldCheck,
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
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs font-semibold border border-wise-ink/10 animate-pulse">
            <Loader2 size={12} className="animate-spin text-wise-positive" />
            <span>Checking</span>
          </div>
        );

      case 'available':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-primary-pale text-wise-positive-deep text-xs font-bold border border-wise-primary-neutral/50">
            <CheckCircle2 size={13} className="text-wise-positive" />
            <span>Available</span>
          </div>
        );

      case 'taken':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-body text-xs font-semibold border border-wise-ink/10">
            <XCircle size={13} className="text-wise-mute" />
            <span>Registered</span>
          </div>
        );

      case 'shield_protected':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
            <ShieldAlert size={13} className="text-amber-600" />
            <span>Direct Check</span>
          </div>
        );

      case 'invalid':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-negative-bg text-wise-canvas text-xs font-bold">
            <AlertTriangle size={13} className="text-wise-warning" />
            <span>Invalid</span>
          </div>
        );

      case 'idle':
      default:
        return (
          <div className="px-3 py-1 rounded-wise-pill bg-wise-canvas-soft text-wise-mute text-xs font-semibold border border-wise-ink/10">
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
      className={`relative flex flex-col justify-between p-6 rounded-wise-xl bg-wise-canvas border transition-all duration-200 ${
        currentStatus === 'available'
          ? 'border-wise-primary-neutral shadow-[0_4px_16px_rgba(159,232,112,0.14)]'
          : 'border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.03)] hover:border-wise-ink/20'
      }`}
    >
      <div>
        {/* Top Header: Platform Icon, Name, Category & Status Badge */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            {/* Platform Icon Box */}
            <div className="w-11 h-11 rounded-wise-lg flex items-center justify-center shrink-0 bg-wise-canvas-soft border border-wise-ink/10 text-wise-ink">
              <Icon size={22} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-black text-wise-ink text-base tracking-tight truncate leading-tight font-sans">
                  {platform.name}
                </h3>
              </div>
              <span className="text-xs font-medium text-wise-mute capitalize block leading-tight mt-0.5">
                {platform.category}
              </span>
            </div>
          </div>

          {getStatusBadge()}
        </div>

        {/* Verification Source Tag */}
        {result?.verifiedLive && (
          <div className="flex items-center gap-1 text-[11px] font-semibold text-wise-positive-deep mb-2.5 bg-wise-primary-pale/60 px-2 py-0.5 rounded-wise-sm w-fit">
            <ShieldCheck size={12} className="text-wise-positive" />
            <span>Verified via {platform.verificationSource || 'Live API'}</span>
            {result.responseTimeMs && (
              <span className="text-wise-mute font-normal font-mono">({result.responseTimeMs}ms)</span>
            )}
          </div>
        )}

        {/* Profile URL Preview Band */}
        <div className="mb-3.5">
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

        {/* Status description */}
        <div className="mb-4 text-xs min-h-[32px] flex items-center">
          {currentStatus === 'available' && (
            <p className="text-wise-positive-deep font-semibold">
              Confirmed available to register on {platform.name}.
            </p>
          )}

          {currentStatus === 'taken' && (
            <p className="text-wise-body font-normal">
              An account with this handle is registered on {platform.name}.
            </p>
          )}

          {currentStatus === 'shield_protected' && (
            <p className="text-amber-800 font-medium">
              Protected by anti-bot shield. Click below to verify directly on {platform.name}.
            </p>
          )}

          {currentStatus === 'invalid' && (
            <p className="text-wise-negative font-semibold">
              {result?.statusMessage || 'Does not match network rules.'}
            </p>
          )}

          {currentStatus === 'checking' && (
            <p className="text-wise-mute italic">Querying real live status...</p>
          )}

          {currentStatus === 'idle' && (
            <p className="text-wise-mute">
              {platform.rules.allowedCharsDescription}
            </p>
          )}
        </div>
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
        ) : currentStatus === 'shield_protected' ? (
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-wise-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold active:scale-[0.98] transition-all shadow-xs"
          >
            <span>Verify on {platform.name}</span>
            <ExternalLink size={14} />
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

        {/* Manual Result Override */}
        <div className="flex items-center justify-between text-[11px] text-wise-mute pt-1 px-1">
          <span>Manual override:</span>
          <div className="flex items-center gap-1.5 font-semibold">
            <button
              type="button"
              onClick={() => {
                onManualStatusChange(platform.id, 'available');
                onShowToast(`Marked ${platform.name} as Available`);
              }}
              className={`px-2 py-0.5 rounded-wise-pill transition-colors ${
                currentStatus === 'available'
                  ? 'bg-wise-primary-pale text-wise-positive-deep'
                  : 'hover:bg-wise-canvas-soft text-wise-body'
              }`}
            >
              Available
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => {
                onManualStatusChange(platform.id, 'taken');
                onShowToast(`Marked ${platform.name} as Taken`);
              }}
              className={`px-2 py-0.5 rounded-wise-pill transition-colors ${
                currentStatus === 'taken'
                  ? 'bg-wise-ink text-wise-canvas'
                  : 'hover:bg-wise-canvas-soft text-wise-body'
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
