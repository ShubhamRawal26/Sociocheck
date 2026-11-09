import React from 'react';
import { Search, CheckCircle2, XCircle, AlertTriangle, Layers, Copy, Download, X } from 'lucide-react';
import type { AvailabilityStatus, PlatformCategory } from '../types/platform';

interface FilterBarProps {
  activeStatus: AvailabilityStatus | 'all';
  onStatusChange: (status: AvailabilityStatus | 'all') => void;
  activeCategory: PlatformCategory;
  onCategoryChange: (cat: PlatformCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  counts: {
    total: number;
    available: number;
    taken: number;
    invalid: number;
  };
  onExportSummary: () => void;
  onCopyAvailable: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  activeStatus,
  onStatusChange,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  counts,
  onExportSummary,
  onCopyAvailable,
}) => {
  return (
    <div className="w-full bg-wise-canvas rounded-wise-xl p-3.5 sm:p-5 border border-wise-ink/10 shadow-[0_2px_8px_rgba(14,15,12,0.04)] mb-6 space-y-3.5">
      {/* Top Tier: Status Filters & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-wise-ink/5">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none -mx-1 px-1 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={() => onStatusChange('all')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-all shrink-0 cursor-pointer ${
              activeStatus === 'all'
                ? 'bg-wise-ink text-wise-canvas shadow-xs'
                : 'bg-wise-canvas-soft text-wise-body hover:text-wise-ink hover:bg-wise-canvas border border-wise-ink/10'
            }`}
          >
            <Layers size={13} />
            <span>All ({counts.total})</span>
          </button>

          <button
            type="button"
            onClick={() => onStatusChange('available')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-all shrink-0 cursor-pointer ${
              activeStatus === 'available'
                ? 'bg-wise-primary text-wise-on-primary font-bold shadow-xs'
                : 'bg-wise-canvas-soft text-wise-body hover:text-wise-positive-deep hover:bg-wise-primary-pale border border-wise-ink/10'
            }`}
          >
            <CheckCircle2
              size={13}
              className={activeStatus === 'available' ? 'text-wise-on-primary' : 'text-wise-positive'}
            />
            <span>Available ({counts.available})</span>
          </button>

          <button
            type="button"
            onClick={() => onStatusChange('taken')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-all shrink-0 cursor-pointer ${
              activeStatus === 'taken'
                ? 'bg-wise-ink text-wise-canvas shadow-xs'
                : 'bg-wise-canvas-soft text-wise-body hover:text-wise-ink hover:bg-wise-canvas border border-wise-ink/10'
            }`}
          >
            <XCircle size={13} className="text-wise-mute" />
            <span>Registered ({counts.taken})</span>
          </button>

          {counts.invalid > 0 && (
            <button
              type="button"
              onClick={() => onStatusChange('invalid')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                activeStatus === 'invalid'
                  ? 'bg-wise-negative text-wise-canvas shadow-xs'
                  : 'bg-wise-canvas-soft text-wise-negative dark:text-red-400 hover:bg-wise-negative-bg/10 dark:hover:bg-red-950/30 border border-wise-negative/20 dark:border-red-900/40'
              }`}
            >
              <AlertTriangle size={13} />
              <span>Invalid ({counts.invalid})</span>
            </button>
          )}
        </div>

        {/* Action Buttons — Symmetrical 50/50 split on mobile, inline on tablet/desktop */}
        <div
          className={`grid ${
            counts.available > 0 ? 'grid-cols-2' : 'grid-cols-1'
          } sm:flex sm:items-center gap-2 w-full sm:w-auto shrink-0`}
        >
          {counts.available > 0 && (
            <button
              type="button"
              onClick={onCopyAvailable}
              className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold bg-wise-primary-pale text-wise-positive-deep border border-wise-primary-neutral/40 hover:bg-wise-primary hover:text-wise-on-primary transition-all shadow-xs cursor-pointer"
              title="Copy available handles"
            >
              <Copy size={12} />
              <span>Copy available</span>
            </button>
          )}

          <button
            type="button"
            onClick={onExportSummary}
            className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold bg-wise-canvas-soft text-wise-ink border border-wise-ink/15 hover:bg-wise-canvas hover:border-wise-ink/30 transition-all shadow-xs cursor-pointer"
            title="Export full summary"
          >
            <Download size={12} />
            <span>Export list</span>
          </button>
        </div>
      </div>

      {/* Bottom Tier: Category Selector & Search Input */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Category Selector Pills */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 sm:pb-0">
          {(['all', 'social', 'developer', 'content'] as PlatformCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`px-3 py-1.5 rounded-wise-pill text-xs capitalize transition-colors shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'font-bold text-wise-ink bg-wise-canvas-soft border border-wise-ink/15 shadow-xs'
                  : 'font-semibold text-wise-mute hover:text-wise-ink hover:bg-wise-canvas-soft'
              }`}
            >
              {cat === 'all' ? 'All categories' : cat}
            </button>
          ))}
        </div>

        {/* Search Input — Symmetrical full width on mobile, compact on tablet/desktop */}
        <div className="relative w-full sm:w-64 shrink-0">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-wise-mute" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search network name..."
            className="w-full pl-8 pr-7 py-1.5 bg-wise-canvas-soft border border-wise-ink/15 rounded-wise-pill text-xs font-medium text-wise-ink placeholder:text-wise-mute focus:outline-none focus:border-wise-ink focus:bg-wise-canvas transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-wise-mute hover:text-wise-ink p-0.5 transition-colors"
              title="Clear search"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
