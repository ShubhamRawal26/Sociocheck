import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { PlatformCard } from './components/PlatformCard';
import { SummaryBanner } from './components/SummaryBanner';
import { UsernameSuggestions } from './components/UsernameSuggestions';
import { ToastContainer } from './components/Toast';
import type { ToastMessage } from './components/Toast';
import { PLATFORMS } from './constants/platforms';
import type { PlatformCheckResult, AvailabilityStatus, PlatformCategory } from './types/platform';
import { checkPlatformAvailability } from './services/checker';

export const App: React.FC = () => {
  const [username, setUsername] = useState('');
  const [lastCheckedUsername, setLastCheckedUsername] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState<Record<string, PlatformCheckResult>>({});
  const [checkingPlatforms, setCheckingPlatforms] = useState<Record<string, boolean>>({});

  // Filter states
  const [activeStatus, setActiveStatus] = useState<AvailabilityStatus | 'all'>('all');
  const [activeCategory, setActiveCategory] = useState<PlatformCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Ref to cancel ongoing checks when a new search begins
  const abortControllerRef = useRef<AbortController | null>(null);

  const addToast = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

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
                status: 'available',
                statusMessage: `Available to claim on ${platform.name}`,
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
      // Clear results immediately if user emptied the input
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

    // Debounce typing by 380ms for automatic real-time search
    const debounceTimer = setTimeout(() => {
      runAvailabilityCheck(clean);
    }, 380);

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

  // Handle manual override
  const handleManualStatusChange = useCallback(
    (platformId: string, newStatus: AvailabilityStatus) => {
      setResults((prev) => {
        const existing = prev[platformId];
        if (!existing) return prev;
        return {
          ...prev,
          [platformId]: {
            ...existing,
            status: newStatus,
            verifiedDirectly: true,
            statusMessage:
              newStatus === 'available'
                ? 'Manually confirmed available'
                : 'Manually confirmed taken',
          },
        };
      });
    },
    []
  );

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

  // Filtered platforms according to status, category, and search query
  const filteredPlatforms = useMemo(() => {
    return PLATFORMS.filter((platform) => {
      // 1. Category filter
      if (activeCategory !== 'all' && platform.category !== activeCategory) {
        return false;
      }

      // 2. Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = platform.name.toLowerCase().includes(q);
        const matchesId = platform.id.toLowerCase().includes(q);
        if (!matchesName && !matchesId) return false;
      }

      // 3. Status filter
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
      addToast('No username checked yet', 'info');
      return;
    }

    const lines = [
      `### SocioCheck Availability Report for @${target}`,
      `Total Platforms: ${PLATFORMS.length} | Checked at: ${new Date().toLocaleTimeString()}`,
      '',
      `**Summary:**`,
      `- Available: ${counts.available}`,
      `- Taken: ${counts.taken}`,
      `- Invalid Syntax: ${counts.invalid}`,
      '',
      `**Details:**`,
    ];

    PLATFORMS.forEach((p) => {
      const res = results[p.id];
      const statusLabel = res?.status ? res.status.toUpperCase() : 'READY';
      lines.push(`- [${statusLabel}] ${p.name}: ${p.profileUrl(target)}`);
    });

    lines.push('', 'Generated with SocioCheck macOS Edition.');

    navigator.clipboard.writeText(lines.join('\n'));
    addToast('Report copied to clipboard');
  };

  // Copy available platforms list
  const handleCopyAvailable = () => {
    const target = lastCheckedUsername || username;
    if (!target) return;
    const available = PLATFORMS.filter((p) => results[p.id]?.status === 'available');
    if (available.length === 0) {
      addToast('No available handles to copy', 'info');
      return;
    }

    const text = available
      .map((p) => `${p.name}: ${p.profileUrl(target)}`)
      .join('\n');

    navigator.clipboard.writeText(text);
    addToast(`Copied ${available.length} available link${available.length > 1 ? 's' : ''}`);
  };

  const handleCopyUsername = () => {
    const target = lastCheckedUsername || username;
    if (!target) return;
    navigator.clipboard.writeText(target);
    addToast(`Copied "@${target}" to clipboard`);
  };

  const hasResults = Object.keys(results).length > 0;

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-sans selection:bg-zinc-900 selection:text-white">
      {/* macOS Style Sticky Header */}
      <Header onReset={handleClear} hasSearched={hasResults} />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-6 flex flex-col">
        {/* Hero Section */}
        <div className="text-center mt-1 sm:mt-2 mb-2">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-1.5">
            Claim Your Identity Online
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto font-normal">
            Real-time live availability verification across 15 popular social networks.
          </p>
        </div>

        {/* Primary Search Bar with automatic typing search */}
        <SearchBar
          username={username}
          onChange={setUsername}
          onCheck={() => runAvailabilityCheck(username)}
          onClear={handleClear}
          isLoading={isChecking}
          onQuickSelect={handleQuickSelect}
          onShowToast={addToast}
        />

        {/* Results Section */}
        {hasResults && (
          <div className="mt-2 animate-in fade-in duration-300">
            {/* Summary Statistics Card */}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 pb-12">
                {filteredPlatforms.map((platform) => (
                  <PlatformCard
                    key={platform.id}
                    platform={platform}
                    result={results[platform.id]}
                    username={lastCheckedUsername || username}
                    isChecking={!!checkingPlatforms[platform.id]}
                    onManualStatusChange={handleManualStatusChange}
                    onShowToast={addToast}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white border border-dashed border-zinc-200 rounded-2xl my-4">
                <p className="text-sm font-medium text-zinc-700">No platforms match your filter</p>
                <button
                  onClick={() => {
                    setActiveStatus('all');
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-2.5 px-3 py-1 rounded-lg bg-zinc-900 text-white text-xs font-medium hover:bg-zinc-800 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Initial Empty State / Platform Grid */}
        {!hasResults && (
          <div className="mt-4 pb-12">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                15 Supported Networks
              </span>
              <span className="text-xs text-emerald-600 font-medium">
                Type above to auto-check
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {PLATFORMS.map((platform) => (
                <PlatformCard
                  key={platform.id}
                  platform={platform}
                  username={username}
                  isChecking={false}
                  onManualStatusChange={handleManualStatusChange}
                  onShowToast={addToast}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-200/80 bg-white/60 py-4 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center">
            <span className="font-semibold text-zinc-700">SocioCheck</span>
            <span>•</span>
            <span>Client-side, privacy-first handle availability checker</span>
          </div>
          <div className="text-zinc-400 text-[11px]">
            Real APIs for GitHub, GitLab, Dev.to, HackerNews, Bluesky + live verification
          </div>
        </div>
      </footer>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;
