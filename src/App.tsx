import React, { useState, useEffect, useMemo, useCallback } from 'react';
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

  const addToast = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Check availability across all platforms
  const runAvailabilityCheck = useCallback(
    async (targetUsername: string) => {
      const sanitized = targetUsername.trim().replace(/^@+/, '');
      if (!sanitized) return;

      setIsChecking(true);
      setLastCheckedUsername(sanitized);

      // Initialize checking state for all platforms
      const initialChecking: Record<string, boolean> = {};
      PLATFORMS.forEach((p) => {
        initialChecking[p.id] = true;
      });
      setCheckingPlatforms(initialChecking);

      // Execute checks concurrently and stream updates per platform
      const promises = PLATFORMS.map(async (platform) => {
        try {
          const res = await checkPlatformAvailability(sanitized, platform);
          setResults((prev) => ({ ...prev, [platform.id]: res }));
        } catch {
          setResults((prev) => ({
            ...prev,
            [platform.id]: {
              platformId: platform.id,
              status: 'unable_to_verify',
              statusMessage: 'Unexpected error occurred during check',
              profileUrl: platform.profileUrl(sanitized),
            },
          }));
        } finally {
          setCheckingPlatforms((prev) => ({ ...prev, [platform.id]: false }));
        }
      });

      await Promise.allSettled(promises);
      setIsChecking(false);

      // Update URL query parameter cleanly without reloading
      const url = new URL(window.location.href);
      url.searchParams.set('u', sanitized);
      window.history.replaceState({}, '', url.toString());
    },
    []
  );

  // Initialize from URL query param if present
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryUser = params.get('u') || params.get('username') || params.get('q');
    if (queryUser) {
      const clean = queryUser.trim().replace(/^@+/, '');
      setUsername(clean);
      runAvailabilityCheck(clean);
    }
  }, [runAvailabilityCheck]);

  // Handle manual status override for a platform (e.g. after manual verification)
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
    runAvailabilityCheck(name);
  };

  // Compute status counts
  const counts = useMemo(() => {
    let available = 0;
    let taken = 0;
    let unableToVerify = 0;
    let invalid = 0;

    PLATFORMS.forEach((p) => {
      const res = results[p.id];
      if (!res) return;
      if (res.status === 'available') available++;
      else if (res.status === 'taken') taken++;
      else if (res.status === 'unable_to_verify') unableToVerify++;
      else if (res.status === 'invalid') invalid++;
    });

    return {
      total: PLATFORMS.length,
      available,
      taken,
      unableToVerify,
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
    if (!lastCheckedUsername) {
      addToast('No username checked yet', 'info');
      return;
    }

    const lines = [
      `### SocioCheck Availability Report for @${lastCheckedUsername}`,
      `Total Platforms: ${PLATFORMS.length} | Checked at: ${new Date().toLocaleTimeString()}`,
      '',
      `**Summary:**`,
      `- Available: ${counts.available}`,
      `- Taken: ${counts.taken}`,
      `- Manual Verification: ${counts.unableToVerify}`,
      `- Invalid Syntax: ${counts.invalid}`,
      '',
      `**Details:**`,
    ];

    PLATFORMS.forEach((p) => {
      const res = results[p.id];
      const statusLabel = res?.status ? res.status.toUpperCase() : 'PENDING';
      lines.push(`- [${statusLabel}] ${p.name}: ${p.profileUrl(lastCheckedUsername)}`);
    });

    lines.push('', 'Generated with SocioCheck macOS Edition.');

    navigator.clipboard.writeText(lines.join('\n'));
    addToast('Complete report copied to clipboard');
  };

  // Copy available platforms list
  const handleCopyAvailable = () => {
    if (!lastCheckedUsername) return;
    const available = PLATFORMS.filter((p) => results[p.id]?.status === 'available');
    if (available.length === 0) {
      addToast('No available handles to copy', 'info');
      return;
    }

    const text = available
      .map((p) => `${p.name}: ${p.profileUrl(lastCheckedUsername)}`)
      .join('\n');

    navigator.clipboard.writeText(text);
    addToast(`Copied ${available.length} available link${available.length > 1 ? 's' : ''}`);
  };

  const handleCopyUsername = () => {
    if (!lastCheckedUsername) return;
    navigator.clipboard.writeText(lastCheckedUsername);
    addToast(`Copied "@${lastCheckedUsername}" to clipboard`);
  };

  const hasResults = Object.keys(results).length > 0;

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-sans selection:bg-zinc-900 selection:text-white">
      {/* macOS Style Sticky Header */}
      <Header onReset={handleClear} hasSearched={hasResults} />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col">
        {/* Hero Section */}
        <div className="text-center mt-2 mb-2">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-2">
            Claim Your Identity Online
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 max-w-lg mx-auto font-normal">
            Check handle availability across major networks with real API verification & constraint validation.
          </p>
        </div>

        {/* Primary Search Bar */}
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
          <div className="mt-4 animate-in fade-in duration-300">
            {/* Summary Statistics Card */}
            <SummaryBanner
              username={lastCheckedUsername}
              counts={counts}
              onExportReport={handleExportReport}
              onCopyUsername={handleCopyUsername}
              availableCount={counts.available}
            />

            {/* Alternative Handle Suggestions (if some are taken or user wants variations) */}
            <UsernameSuggestions
              currentUsername={lastCheckedUsername}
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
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
              <div className="text-center py-16 bg-white/60 border border-dashed border-zinc-200 rounded-2xl my-6">
                <p className="text-sm font-medium text-zinc-700">No platforms match your current filter</p>
                <p className="text-xs text-zinc-400 mt-1">Try resetting the status filter or search query</p>
                <button
                  onClick={() => {
                    setActiveStatus('all');
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-3 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-medium hover:bg-zinc-800 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Initial Empty State / Platform Showcase when not checked yet */}
        {!hasResults && (
          <div className="mt-8 pb-12">
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                Supported Platforms ({PLATFORMS.length})
              </span>
              <span className="text-xs text-zinc-400">
                Official constraints & live inspection
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
      <footer className="w-full border-t border-zinc-200/60 bg-white/40 py-6 mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-700">SocioCheck</span>
            <span>•</span>
            <span>Client-side, privacy-preserving handle availability checker</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>No backend storage</span>
            <span>•</span>
            <span>CORS & anti-bot compliant</span>
          </div>
        </div>
      </footer>

      {/* Toast Notifications Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;

