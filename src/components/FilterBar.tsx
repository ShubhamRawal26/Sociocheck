import React from 'react';
import { Search, CheckCircle2, XCircle, AlertTriangle, Layers, Copy } from 'lucide-react';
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
    <div className="w-full space-y-3.5 mb-6">
      {/* Top row: Status Tabs & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Status Pill Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            onClick={() => onStatusChange('all')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-all shrink-0 ${
              activeStatus === 'all'
                ? 'bg-wise-ink text-wise-canvas shadow-xs'
                : 'bg-wise-canvas text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft border border-wise-ink/10'
            }`}
          >
            <Layers size={13} />
            <span>All Networks</span>
            <span
              className={`px-1.5 py-0.2 rounded-wise-pill text-[10px] font-bold ${
                activeStatus === 'all' ? 'bg-wise-body text-wise-canvas' : 'bg-wise-canvas-soft text-wise-body'
              }`}
            >
              {counts.total}
            </span>
          </button>

          <button
            onClick={() => onStatusChange('available')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-all shrink-0 ${
              activeStatus === 'available'
                ? 'bg-wise-primary text-wise-on-primary shadow-xs'
                : 'bg-wise-canvas text-wise-body hover:text-wise-positive-deep hover:bg-wise-primary-pale border border-wise-ink/10'
            }`}
          >
            <CheckCircle2 size={13} className={activeStatus === 'available' ? 'text-wise-on-primary' : 'text-wise-positive'} />
            <span>Available</span>
            <span
              className={`px-1.5 py-0.2 rounded-wise-pill text-[10px] font-bold ${
                activeStatus === 'available' ? 'bg-wise-ink text-wise-primary' : 'bg-wise-primary-pale text-wise-positive-deep'
              }`}
            >
              {counts.available}
            </span>
          </button>

          <button
            onClick={() => onStatusChange('taken')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-all shrink-0 ${
              activeStatus === 'taken'
                ? 'bg-wise-ink text-wise-canvas shadow-xs'
                : 'bg-wise-canvas text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft border border-wise-ink/10'
            }`}
          >
            <XCircle size={13} className={activeStatus === 'taken' ? 'text-wise-mute' : 'text-wise-mute'} />
            <span>Registered</span>
            <span
              className={`px-1.5 py-0.2 rounded-wise-pill text-[10px] font-bold ${
                activeStatus === 'taken' ? 'bg-wise-body text-wise-canvas' : 'bg-wise-canvas-soft text-wise-body'
              }`}
            >
              {counts.taken}
            </span>
          </button>

          {counts.invalid > 0 && (
            <button
              onClick={() => onStatusChange('invalid')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-all shrink-0 ${
                activeStatus === 'invalid'
                  ? 'bg-wise-negative text-wise-canvas shadow-xs'
                  : 'bg-wise-canvas text-wise-negative hover:bg-wise-negative-bg/10 border border-wise-negative/20'
              }`}
            >
              <AlertTriangle size={13} />
              <span>Invalid Format</span>
              <span className="px-1.5 py-0.2 rounded-wise-pill text-[10px] font-bold bg-wise-canvas text-wise-negative">
                {counts.invalid}
              </span>
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
          {counts.available > 0 && (
            <button
              onClick={onCopyAvailable}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold bg-wise-primary-pale text-wise-positive-deep border border-wise-primary-neutral/50 hover:bg-wise-primary hover:text-wise-on-primary transition-all shadow-xs"
              title="Copy available handles"
            >
              <Copy size={12} />
              <span>Copy available ({counts.available})</span>
            </button>
          )}

          <button
            onClick={onExportSummary}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold bg-wise-canvas text-wise-ink border border-wise-ink/15 hover:bg-wise-canvas-soft transition-colors shadow-xs"
            title="Export full summary"
          >
            <Copy size={12} />
            <span>Export list</span>
          </button>
        </div>
      </div>

      {/* Bottom row: Category filter & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        {/* Category Selector */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 sm:pb-0">
          {(['all', 'social', 'developer', 'content'] as PlatformCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-3 py-1 rounded-wise-pill text-xs capitalize transition-colors shrink-0 ${
                activeCategory === cat
                  ? 'font-bold text-wise-ink bg-wise-canvas border border-wise-ink/15 shadow-xs'
                  : 'font-semibold text-wise-body hover:text-wise-ink hover:bg-wise-canvas-soft'
              }`}
            >
              {cat === 'all' ? 'All categories' : cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-wise-mute" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search network name..."
            className="w-full pl-8 pr-3 py-1.5 bg-wise-canvas border border-wise-ink/15 rounded-wise-md text-xs text-wise-ink placeholder:text-wise-mute focus:outline-none focus:border-wise-ink transition-all"
          />
        </div>
      </div>
    </div>
  );
};
