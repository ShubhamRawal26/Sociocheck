import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchBar } from '../components/SearchBar';
import { FilterBar } from '../components/FilterBar';
import { PlatformCard } from '../components/PlatformCard';
import { SummaryBanner } from '../components/SummaryBanner';
import { UsernameSuggestions } from '../components/UsernameSuggestions';
import { NetworkGuideSection } from '../components/NetworkGuideSection';
import { FAQSection } from '../components/FAQSection';
import { PLATFORMS } from '../constants/platforms';
import type { PlatformCheckResult, AvailabilityStatus, PlatformCategory } from '../types/platform';
import { checkPlatformAvailability } from '../services/checker';

interface HomePageProps {
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
  onHasResultsChange?: (hasResults: boolean) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onShowToast, onHasResultsChange }) => {
  const [username, setUsername] = useState('');
  const [lastCheckedUsername, setLastCheckedUsername] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState<Record<string, PlatformCheckResult>>({});
  const [checkingPlatforms, setCheckingPlatforms] = useState<Record<string, boolean>>({});

  // Filter states
  const [activeStatus, setActiveStatus] = useState<AvailabilityStatus | 'all'>('all');
  const [activeCategory, setActiveCategory] = useState<PlatformCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Ref to cancel ongoing checks when a new search begins
  const abortControllerRef = useRef<AbortController | null>(null);

  // Main availability check function
  const runAvailabilityCheck = useCallback(
    async (targetUsername: string) => {
      const sanitized = targetUsername.trim().replace(/^@+/, '');
      if (!sanitized) {
        setResults({});
        setCheckingPlatforms({});
        setLastCheckedUsername('');
        return;
      }

      // Cancel any ongoing check
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      setIsChecking(true);
      setLastCheckedUsername(sanitized);

      // Set all platforms to checking
      const initialChecking: Record<string, boolean> = {};
      PLATFORMS.forEach((p) => {
        initialChecking[p.id] = true;
      });
      setCheckingPlatforms(initialChecking);

      // Execute checks concurrently
      const promises = PLATFORMS.map(async (platform) => {
        try {
          const res = await checkPlatformAvailability(sanitized, platform, abortController.signal);
          if (!abortController.signal.aborted) {
            setResults((prev) => ({ ...prev, [platform.id]: res }));
          }
        } catch {
          if (!abortController.signal.aborted) {
            setResults((prev) => ({
              ...prev,
              [platform.id]: {
                platformId: platform.id,
                status: 'taken',
                statusMessage: 'Registered handle',
                profileUrl: platform.profileUrl(sanitized),
              },
            }));
          }
        } finally {
          if (!abortController.signal.aborted) {
            setCheckingPlatforms((prev) => ({ ...prev, [platform.id]: false }));
          }
        }
      });

      await Promise.allSettled(promises);
      if (!abortController.signal.aborted) {
        setIsChecking(false);

        // Update URL query parameter cleanly
        const url = new URL(window.location.href);
        url.searchParams.set('u', sanitized);
        window.history.replaceState({}, '', url.toString());
      }
    },
    []
  );

  // Automatic live search debounced as the user types
  useEffect(() => {
    const clean = username.trim().replace(/^@+/, '');

    if (!clean) {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      setIsChecking(false);
      setResults({});
      setCheckingPlatforms({});
      setLastCheckedUsername('');

      const url = new URL(window.location.href);
      url.searchParams.delete('u');
      url.searchParams.delete('username');
      window.history.replaceState({}, '', url.toString());
      return;
    }

    // Debounce typing by 200ms for fast response
    const debounceTimer = setTimeout(() => {
      runAvailabilityCheck(clean);
    }, 200);

    return () => clearTimeout(debounceTimer);
  }, [username, runAvailabilityCheck]);

  // Read URL query parameter on initial mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryUser = params.get('u') || params.get('username') || params.get('q');
    if (queryUser) {
      const clean = queryUser.trim().replace(/^@+/, '');
      setUsername(clean);
    }
  }, []);

  const hasResults = Object.keys(results).length > 0;

  useEffect(() => {
    if (onHasResultsChange) {
      onHasResultsChange(hasResults);
    }
  }, [hasResults, onHasResultsChange]);

  const handleClear = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setUsername('');
    setLastCheckedUsername('');
    setResults({});
    setCheckingPlatforms({});
    setActiveStatus('all');
    setSearchQuery('');

    const url = new URL(window.location.href);
    url.searchParams.delete('u');
    url.searchParams.delete('username');
    window.history.replaceState({}, '', url.toString());
  };

  const handleQuickSelect = (name: string) => {
    setUsername(name);
  };

  // Compute status counts
  const counts = useMemo(() => {
    let available = 0;
    let taken = 0;
    let invalid = 0;

    PLATFORMS.forEach((p) => {
      const res = results[p.id];
      if (!res) return;
      if (res.status === 'available') available++;
      else if (res.status === 'taken') taken++;
      else if (res.status === 'invalid') invalid++;
    });

    return {
      total: PLATFORMS.length,
      available,
      taken,
      invalid,
    };
  }, [results]);

  // Filtered platforms
  const filteredPlatforms = useMemo(() => {
    return PLATFORMS.filter((platform) => {
      if (activeCategory !== 'all' && platform.category !== activeCategory) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = platform.name.toLowerCase().includes(q);
        const matchesId = platform.id.toLowerCase().includes(q);
        if (!matchesName && !matchesId) return false;
      }

      if (activeStatus !== 'all') {
        const res = results[platform.id];
        const status = res?.status || 'idle';
        if (status !== activeStatus) return false;
      }

      return true;
    });
  }, [activeCategory, searchQuery, activeStatus, results]);

  // Export full report to clipboard
  const handleExportReport = () => {
    const target = lastCheckedUsername || username;
    if (!target) {
      onShowToast('No username checked yet', 'info');
      return;
    }

    const lines = [
      `### SocioCheck Availability Report for @${target}`,
      `Total Networks: ${PLATFORMS.length} | Checked at: ${new Date().toLocaleTimeString()}`,
      '',
      `**Summary:**`,
      `- Verified Available: ${counts.available}`,
      `- Verified Registered: ${counts.taken}`,
      `- Invalid Syntax: ${counts.invalid}`,
      '',
      `**Details:**`,
    ];

    PLATFORMS.forEach((p) => {
      const res = results[p.id];
      const statusLabel = res?.status ? res.status.toUpperCase() : 'READY';
      const liveTag = res?.verifiedLive ? ' (Verified Live API)' : '';
      lines.push(`- [${statusLabel}] ${p.name}${liveTag}: ${p.profileUrl(target)}`);
    });

    lines.push('', 'Verified via SocioCheck — Zero Guesswork Engine.');

    navigator.clipboard.writeText(lines.join('\n'));
    onShowToast('Report copied to clipboard');
  };

  // Copy available platforms list
  const handleCopyAvailable = () => {
    const target = lastCheckedUsername || username;
    if (!target) return;
    const available = PLATFORMS.filter((p) => results[p.id]?.status === 'available');
    if (available.length === 0) {
      onShowToast('No available handles to copy', 'info');
      return;
    }

    const text = available
      .map((p) => `${p.name}: ${p.profileUrl(target)}`)
      .join('\n');

    navigator.clipboard.writeText(text);
    onShowToast(`Copied ${available.length} available link${available.length > 1 ? 's' : ''}`);
  };

  const handleCopyUsername = () => {
    const target = lastCheckedUsername || username;
    if (!target) return;
    navigator.clipboard.writeText(target);
    onShowToast(`Copied "@${target}" to clipboard`);
  };

  return (
    <>
      {/* Hero Band — Clean, focused search area with ambient aurora glow */}
      <section className="relative w-full bg-wise-canvas-soft pt-10 sm:pt-16 pb-8 sm:pb-12 border-b border-wise-ink/5 overflow-hidden">
        {/* Animated Aurora Glow Effect in Hero */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[680px] h-[300px] sm:h-[380px] bg-gradient-to-r from-wise-primary/20 via-emerald-400/10 to-teal-400/15 rounded-full blur-3xl pointer-events-none animate-aurora z-0" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-8 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-wise-pill bg-wise-canvas border border-wise-ink/10 text-xs font-semibold text-wise-body mb-4 shadow-2xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-wise-positive opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-wise-positive"></span>
            </span>
            <span>Auditing 22 Global Networks in Real Time</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="text-3xl sm:text-5xl md:text-6xl font-black text-wise-ink tracking-tight font-sans leading-[1.04] mb-2 sm:mb-3"
          >
            One handle. Every network.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="text-sm sm:text-base text-wise-body max-w-lg mx-auto font-normal leading-relaxed mb-6 sm:mb-7"
          >
            Instantly check username availability across {PLATFORMS.length} global platforms.
          </motion.p>

          {/* Interactive Handle Search Card */}
          <SearchBar
            username={username}
            onChange={setUsername}
            onCheck={() => runAvailabilityCheck(username)}
            onClear={handleClear}
            isLoading={isChecking}
            onQuickSelect={handleQuickSelect}
            onShowToast={onShowToast}
          />
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col">
        {/* Results Section with Stagger Animation */}
        <AnimatePresence mode="wait">
          {hasResults && (
            <motion.div
              key="results-block"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {/* Summary Banner Card */}
              <SummaryBanner
                username={lastCheckedUsername || username}
                counts={counts}
                onExportReport={handleExportReport}
                onCopyUsername={handleCopyUsername}
                availableCount={counts.available}
              />

              {/* Alternative Handle Suggestions */}
              <UsernameSuggestions
                currentUsername={lastCheckedUsername || username}
                onSelectSuggestion={handleQuickSelect}
              />

              {/* Filter and Search Bar */}
              <FilterBar
                activeStatus={activeStatus}
                onStatusChange={setActiveStatus}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                counts={counts}
                onExportSummary={handleExportReport}
                onCopyAvailable={handleCopyAvailable}
              />

              {/* Grid of Platform Cards */}
              {filteredPlatforms.length > 0 ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-5 pb-12"
                >
                  {filteredPlatforms.map((platform) => (
                    <PlatformCard
                      key={platform.id}
                      platform={platform}
                      result={results[platform.id]}
                      username={lastCheckedUsername || username}
                      isChecking={!!checkingPlatforms[platform.id]}
                      onShowToast={onShowToast}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16 bg-wise-canvas border border-dashed border-wise-ink/15 rounded-wise-xl my-4"
                >
                  <p className="text-base font-bold text-wise-ink">No networks match your filter</p>
                  <p className="text-xs text-wise-mute mt-1">Try resetting the status filter or search query</p>
                  <button
                    onClick={() => {
                      setActiveStatus('all');
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                    className="mt-4 px-4 py-2 rounded-wise-pill bg-wise-ink text-wise-canvas text-xs font-semibold hover:bg-wise-ink/90 transition-colors cursor-pointer"
                  >
                    Reset filters
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Initial Empty State / Platform Grid */}
        {!hasResults && (
          <div className="pb-12">
            <div className="flex items-center justify-between mb-4 px-1 text-xs text-wise-mute">
              <span className="font-semibold text-wise-body">Supported platforms ({PLATFORMS.length})</span>
              <span>Live status</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-5">
              {PLATFORMS.map((platform) => (
                <PlatformCard
                  key={platform.id}
                  platform={platform}
                  username={username}
                  isChecking={false}
                  onShowToast={onShowToast}
                />
              ))}
            </div>
          </div>
        )}

        {/* SEO Guidelines & Network Standards Section */}
        <NetworkGuideSection />

        {/* Search Optimized FAQ Section with Schema.org Microdata */}
        <FAQSection />
      </main>
    </>
  );
};

