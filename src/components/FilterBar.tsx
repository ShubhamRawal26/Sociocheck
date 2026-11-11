import React from 'react';
import { motion } from 'framer-motion';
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
  const statusItems: Array<{ id: AvailabilityStatus | 'all'; label: string; count: number; icon: React.ReactNode }> = [
    { id: 'all', label: 'All', count: counts.total, icon: <Layers size={13} /> },
    { id: 'available', label: 'Available', count: counts.available, icon: <CheckCircle2 size={13} /> },
    { id: 'taken', label: 'Registered', count: counts.taken, icon: <XCircle size={13} /> },
    ...(counts.invalid > 0 ? [{ id: 'invalid' as const, label: 'Invalid', count: counts.invalid, icon: <AlertTriangle size={13} /> }] : []),
  ];

  const categories: PlatformCategory[] = ['all', 'social', 'developer', 'content'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full bg-wise-canvas rounded-wise-xl p-3.5 sm:p-5 border border-wise-ink/10 shadow-[0_2px_12px_rgba(14,15,12,0.04)] mb-6 space-y-3.5"
    >
      {/* Top Tier: Status Filters & Action Buttons */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3.5 border-b border-wise-ink/5">
        {/* Status Filter Tabs with Sliding Active Pill */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none -mx-1 px-1 md:mx-0 md:px-0">
          {statusItems.map((item) => {
            const isActive = activeStatus === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onStatusChange(item.id)}
                className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? item.id === 'available'
                      ? 'text-wise-on-primary'
                      : item.id === 'invalid'
                      ? 'text-wise-canvas'
                      : 'text-wise-canvas'
                    : 'text-wise-body hover:text-wise-ink bg-wise-canvas-soft/80 border border-wise-ink/10'
                }`}
              >
                {/* Framer Motion Sliding Pill Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeStatusPill"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className={`absolute inset-0 rounded-wise-pill shadow-xs z-0 ${
                      item.id === 'available'
                        ? 'bg-wise-primary'
                        : item.id === 'invalid'
                        ? 'bg-wise-negative'
                        : 'bg-wise-ink'
                    }`}
                  />
                )}

                <span className="relative z-10 flex items-center gap-1.5">
                  {item.icon}
                  <span>
                    {item.label} ({item.count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Buttons — Symmetrical inline flex with spring tactile feedback */}
        <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
          {counts.available > 0 && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={onCopyAvailable}
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold bg-wise-primary-pale text-wise-positive-deep border border-wise-primary-neutral/40 hover:bg-wise-primary hover:text-wise-on-primary transition-colors shadow-xs cursor-pointer"
              title="Copy available handles"
            >
              <Copy size={12} />
              <span>Copy available</span>
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onExportSummary}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-wise-pill text-xs font-semibold bg-wise-canvas-soft text-wise-ink border border-wise-ink/15 hover:bg-wise-canvas hover:border-wise-ink/30 transition-colors shadow-xs cursor-pointer"
            title="Export full summary"
          >
            <Download size={12} />
            <span>Export list</span>
          </motion.button>
        </div>
      </div>

      {/* Bottom Tier: Category Selector & Search Input */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Category Selector Pills with Sliding Pill */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 md:pb-0">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`relative px-3 py-1.5 rounded-wise-pill text-xs capitalize transition-colors shrink-0 cursor-pointer ${
                  isActive ? 'font-bold text-wise-ink' : 'font-semibold text-wise-mute hover:text-wise-ink'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className="absolute inset-0 rounded-wise-pill bg-wise-canvas-soft border border-wise-ink/15 shadow-xs z-0"
                  />
                )}
                <span className="relative z-10">{cat === 'all' ? 'All categories' : cat}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input — Symmetrical with subtle glow */}
        <div className="relative w-full md:w-64 shrink-0">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-wise-mute" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search network name..."
            className="w-full pl-8 pr-7 py-1.5 bg-wise-canvas-soft border border-wise-ink/15 rounded-wise-pill text-xs font-medium text-wise-ink placeholder:text-wise-mute focus:outline-none focus:border-wise-ink focus:bg-wise-canvas transition-all"
          />
          {searchQuery && (
            <motion.button
              whileTap={{ scale: 0.85 }}
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-wise-mute hover:text-wise-ink p-0.5 transition-colors cursor-pointer"
              title="Clear search"
            >
              <X size={12} />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
