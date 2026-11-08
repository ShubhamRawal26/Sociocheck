export type AvailabilityStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'taken'
  | 'shield_protected'
  | 'invalid';

export type PlatformCategory = 'all' | 'social' | 'developer' | 'content';

export interface PlatformRules {
  minLength: number;
  maxLength: number;
  pattern: RegExp;
  allowedCharsDescription: string;
  notes?: string;
}

export type ApiCheckType =
  | 'github'
  | 'gitlab'
  | 'devto'
  | 'hackernews'
  | 'bluesky'
  | 'twitch'
  | 'wikipedia'
  | 'mastodon'
  | 'dockerhub'
  | 'gravatar'
  | 'npm'
  | 'server_proxy'
  | 'direct_check';

export interface PlatformConfig {
  id: string;
  name: string;
  category: 'social' | 'developer' | 'content';
  rules: PlatformRules;
  profileUrl: (username: string) => string;
  claimUrl?: (username: string) => string;
  apiCheckType: ApiCheckType;
  verificationSource?: string;
}

export interface PlatformCheckResult {
  platformId: string;
  status: AvailabilityStatus;
  statusMessage?: string;
  profileUrl: string;
  claimUrl?: string;
  responseTimeMs?: number;
  statusCode?: number;
  verifiedDirectly?: boolean;
  verifiedLive?: boolean;
}
