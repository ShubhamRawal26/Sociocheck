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
    <div className="w-full space-y-3 mb-5">
      {/* Top row: Status Tabs & Export Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Status Pill Tabs (Scrollable on small screens) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            onClick={() => onStatusChange('all')}
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeStatus === 'all'
                ? 'bg-zinc-900 text-white shadow-xs'
                : 'bg-white text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200'
            }`}
          >
            <Layers size={12} />
            <span>All</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                activeStatus === 'all' ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-500'
              }`}
            >
              {counts.total}
            </span>
          </button>

          <button
            onClick={() => onStatusChange('available')}
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeStatus === 'available'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-zinc-600 hover:text-emerald-700 hover:bg-emerald-50/50 border border-zinc-200'
            }`}
          >
            <CheckCircle2 size={12} className={activeStatus === 'available' ? 'text-emerald-200' : 'text-emerald-600'} />
            <span>Available</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                activeStatus === 'available' ? 'bg-emerald-700 text-emerald-100' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {counts.available}
            </span>
          </button>

          <button
            onClick={() => onStatusChange('taken')}
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeStatus === 'taken'
                ? 'bg-zinc-700 text-white shadow-xs'
                : 'bg-white text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200'
            }`}
          >
            <XCircle size={12} className={activeStatus === 'taken' ? 'text-zinc-300' : 'text-zinc-400'} />
            <span>Taken</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                activeStatus === 'taken' ? 'bg-zinc-600 text-zinc-200' : 'bg-zinc-100 text-zinc-600'
              }`}
            >
              {counts.taken}
            </span>
          </button>

          {counts.invalid > 0 && (
            <button
              onClick={() => onStatusChange('invalid')}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
                activeStatus === 'invalid'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white text-rose-600 hover:bg-rose-50 border border-rose-200'
              }`}
            >
              <AlertTriangle size={12} />
              <span>Invalid</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  activeStatus === 'invalid' ? 'bg-rose-700 text-rose-100' : 'bg-rose-50 text-rose-700'
                }`}
              >
                {counts.invalid}
              </span>
            </button>
          )}
        </div>

        {/* Action Buttons: Copy Available / Export */}
        <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
          {counts.available > 0 && (
            <button
              onClick={onCopyAvailable}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors shadow-2xs"
              title="Copy all available handles"
            >
              <Copy size={11} />
              <span>Available ({counts.available})</span>
            </button>
          )}

          <button
            onClick={onExportSummary}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900 transition-colors shadow-2xs"
            title="Export full report"
          >
            <Copy size={11} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Bottom row: Category selector & Search filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-0.5">
        {/* Category Pills */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 sm:pb-0">
          {(['all', 'social', 'developer', 'content'] as PlatformCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-2.5 py-1 rounded-lg text-xs capitalize transition-colors shrink-0 ${
                activeCategory === cat
                  ? 'font-semibold text-zinc-900 bg-zinc-200/80'
                  : 'font-normal text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        {/* Search platform input */}
        <div className="relative w-full sm:w-56">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter platform name..."
            className="w-full pl-7 pr-3 py-1.5 bg-white border border-zinc-200 rounded-xl text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-900/5 transition-all"
          />
        </div>
      </div>
    </div>
  );
};
