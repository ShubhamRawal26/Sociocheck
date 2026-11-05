import React from 'react';
import { Search, CheckCircle2, XCircle, HelpCircle, AlertTriangle, Layers, Copy } from 'lucide-react';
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
    unableToVerify: number;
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
    <div className="w-full space-y-3 mb-6">
      {/* Top row: Status Tabs & Quick Export Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Status Pill Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => onStatusChange('all')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeStatus === 'all'
                ? 'bg-zinc-900 text-white shadow-sm'
                : 'bg-white text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200/80'
            }`}
          >
            <Layers size={13} />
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
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeStatus === 'available'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-zinc-600 hover:text-emerald-700 hover:bg-emerald-50/50 border border-zinc-200/80'
            }`}
          >
            <CheckCircle2 size={13} className={activeStatus === 'available' ? 'text-emerald-200' : 'text-emerald-500'} />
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
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeStatus === 'taken'
                ? 'bg-zinc-700 text-white shadow-sm'
                : 'bg-white text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200/80'
            }`}
          >
            <XCircle size={13} className={activeStatus === 'taken' ? 'text-zinc-300' : 'text-zinc-400'} />
            <span>Taken</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                activeStatus === 'taken' ? 'bg-zinc-600 text-zinc-200' : 'bg-zinc-100 text-zinc-600'
              }`}
            >
              {counts.taken}
            </span>
          </button>

          <button
            onClick={() => onStatusChange('unable_to_verify')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeStatus === 'unable_to_verify'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-white text-zinc-600 hover:text-amber-800 hover:bg-amber-50/50 border border-zinc-200/80'
            }`}
          >
            <HelpCircle size={13} className={activeStatus === 'unable_to_verify' ? 'text-amber-200' : 'text-amber-500'} />
            <span>Unable to Verify</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                activeStatus === 'unable_to_verify' ? 'bg-amber-700 text-amber-100' : 'bg-amber-50 text-amber-700'
              }`}
            >
              {counts.unableToVerify}
            </span>
          </button>

          {counts.invalid > 0 && (
            <button
              onClick={() => onStatusChange('invalid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
                activeStatus === 'invalid'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-white text-rose-600 hover:bg-rose-50 border border-rose-200'
              }`}
            >
              <AlertTriangle size={13} />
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
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {counts.available > 0 && (
            <button
              onClick={onCopyAvailable}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100/70 transition-colors shadow-sm"
              title="Copy list of all available platforms"
            >
              <Copy size={12} />
              <span>Copy Available ({counts.available})</span>
            </button>
          )}

          <button
            onClick={onExportSummary}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white text-zinc-700 border border-zinc-200/90 hover:bg-zinc-50 hover:text-zinc-900 transition-colors shadow-sm"
            title="Export full summary report"
          >
            <Copy size={12} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Bottom row: Category selector & Platform search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        {/* Category Filters */}
        <div className="flex items-center gap-1">
          {(['all', 'social', 'developer', 'content'] as PlatformCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-2.5 py-1 rounded-lg text-xs capitalize transition-colors ${
                activeCategory === cat
                  ? 'font-semibold text-zinc-900 bg-zinc-200/70'
                  : 'font-normal text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        {/* Search input to filter specific platform */}
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter platforms..."
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-zinc-200/80 rounded-xl text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-900/5 transition-all"
          />
        </div>
      </div>
    </div>
  );
};
