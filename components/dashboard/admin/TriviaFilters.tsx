'use client';

import React from 'react';
import { Search } from 'lucide-react';
import { SegmentedTabs } from '../../ui/SegmentedTabs';

interface TriviaFiltersProps {
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: 'all' | 'pending' | 'used';
  onStatusChange: (val: 'all' | 'pending' | 'used') => void;
  counts: {
    total: number;
    pending: number;
    used: number;
  };
}

export function TriviaFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  counts,
}: TriviaFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
      <div className="relative flex-1 min-w-0">
        <Search className="w-4 h-4 text-text-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Szukaj w treści ciekawostek..."
          className="w-full bg-bg-200 text-text-900 border border-bg-400 rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-text-900 transition-colors placeholder:text-text-500"
        />
      </div>

      <SegmentedTabs
        value={statusFilter}
        onChange={onStatusChange}
        surface="card"
        className="shrink-0 overflow-x-auto"
        items={[
          { id: 'all', label: 'Wszystkie', count: counts.total },
          { id: 'pending', label: 'W kolejce', count: counts.pending },
          { id: 'used', label: 'Wysłane', count: counts.used },
        ]}
      />
    </div>
  );
}
