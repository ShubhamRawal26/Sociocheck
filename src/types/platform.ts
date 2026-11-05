export type AvailabilityStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'taken'
  | 'unable_to_verify'
  | 'invalid';

export type PlatformCategory = 'all' | 'social' | 'developer' | 'content';

export interface PlatformRules {
  minLength: number;
  maxLength: number;
  pattern: RegExp;
  allowedCharsDescription: string;
  notes?: string;
}

export interface PlatformConfig {
  id: string;
  name: string;
  category: 'social' | 'developer' | 'content';
  rules: PlatformRules;
  profileUrl: (username: string) => string;
  claimUrl?: (username: string) => string;
  color?: string; // Subtle brand accent
  apiCheckType: 'github' | 'gitlab' | 'devto' | 'hackernews' | 'bluesky' | 'reddit' | 'cors_probe';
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
}

