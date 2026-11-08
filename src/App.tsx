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
                status: 'shield_protected',
                statusMessage: 'Direct check required',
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

    // Debounce typing by 380ms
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
    let shieldProtected = 0;
    let invalid = 0;

    PLATFORMS.forEach((p) => {
      const res = results[p.id];
      if (!res) return;
      if (res.status === 'available') available++;
      else if (res.status === 'taken') taken++;
      else if (res.status === 'shield_protected') shieldProtected++;
      else if (res.status === 'invalid') invalid++;
    });

    return {
      total: PLATFORMS.length,
      available,
      taken,
      shieldProtected,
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
      addToast('No username checked yet', 'info');
      return;
    }

    const lines = [
      `### SocioCheck Availability Report for @${target}`,
      `Total Networks: ${PLATFORMS.length} | Checked at: ${new Date().toLocaleTimeString()}`,
      '',
      `**Summary:**`,
      `- Verified Available: ${counts.available}`,
      `- Verified Registered: ${counts.taken}`,
      `- Direct Check Needed: ${counts.shieldProtected}`,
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
    <div className="min-h-screen bg-wise-canvas-soft flex flex-col font-sans text-wise-ink selection:bg-wise-primary selection:text-wise-ink">
      {/* Wise Style Sticky Navigation Bar */}
      <Header onReset={handleClear} hasSearched={hasResults} />

      {/* Hero Band — Wise Canvas Soft Surface with Heavy Weight 900 Display */}
      <section className="w-full bg-wise-canvas-soft pt-10 sm:pt-16 pb-8 sm:pb-12 border-b border-wise-ink/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-wise-pill bg-wise-canvas border border-wise-ink/10 text-xs font-semibold text-wise-body mb-5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-wise-primary" />
            <span>Zero Guesswork • Verified Live APIs</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-wise-ink tracking-tight font-sans leading-[0.98] mb-4">
            One handle.<br className="hidden sm:inline" /> Every network.
          </h1>

          <p className="text-base sm:text-lg text-wise-body max-w-xl mx-auto font-normal leading-relaxed mb-8">
            Check availability across {PLATFORMS.length} global networks with verified live APIs, exact HTTP response codes, and zero guesswork.
          </p>

          {/* Interactive Handle Search Card (Wise currency-converter-card archetype) */}
          <SearchBar
            username={username}
            onChange={setUsername}
            onCheck={() => runAvailabilityCheck(username)}
            onClear={handleClear}
            isLoading={isChecking}
            onQuickSelect={handleQuickSelect}
            onShowToast={addToast}
          />
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col">
        {/* Results Section */}
        {hasResults && (
          <div className="animate-in fade-in duration-300">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-12">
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
              <div className="text-center py-16 bg-wise-canvas border border-dashed border-wise-ink/15 rounded-wise-xl my-4">
                <p className="text-base font-bold text-wise-ink">No networks match your filter</p>
                <p className="text-xs text-wise-mute mt-1">Try resetting the status filter or search query</p>
                <button
                  onClick={() => {
                    setActiveStatus('all');
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 rounded-wise-pill bg-wise-ink text-wise-canvas text-xs font-semibold hover:bg-wise-ink/90 transition-colors"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Initial Empty State / Platform Grid */}
        {!hasResults && (
          <div className="pb-12">
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-xs font-black text-wise-body uppercase tracking-wider">
                {PLATFORMS.length} Global Networks Supported
              </span>
              <span className="text-xs text-wise-positive-deep font-semibold">
                Type above for verified live search
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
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

      {/* Wise Style Dark Footer Band */}
      <footer className="w-full bg-wise-ink text-wise-canvas-soft py-12 px-6 sm:px-12 mt-auto border-t border-wise-ink">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-wise-md bg-wise-canvas flex items-center justify-center text-wise-ink font-black">
              @
            </div>
            <div>
              <span className="font-black text-wise-canvas text-base">SocioCheck</span>
              <p className="text-xs text-wise-mute mt-0.5">
                Real-time verified handle availability checker — zero guesswork
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-wise-mute">
            <span>Wise Design Language System</span>
            <span>•</span>
            <span className="text-wise-primary font-semibold">{PLATFORMS.length} Live Networks</span>
            <span>•</span>
            <span>Zero Tracking</span>
          </div>
        </div>
      </footer>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;
