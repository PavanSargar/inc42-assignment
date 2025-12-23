'use client';

import { Calendar, Filter, List } from 'lucide-react';

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  sortBy: 'name' | 'company' | null;
  onSortChange: (value: 'name' | 'company' | null) => void;
  totalCount: number;
}

export function FilterBar({
  searchValue,
  onSearchChange,
  sortBy,
  onSortChange,
  totalCount,
}: FilterBarProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search order, product, customer"
            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
          />
        </div>

        <select
          value={sortBy || ''}
          onChange={(e) =>
            onSortChange((e.target.value as 'name' | 'company' | null) || null)
          }
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm cursor-pointer"
        >
          <option value="">Date range: Last 30 days</option>
          <option value="name">Sort by Name</option>
          <option value="company">Sort by Company</option>
        </select>

        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
          <List className="h-4 w-4" />
          Channel: All (10)
        </button>

        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
          <Filter className="h-4 w-4" />
          Order status: All (10)
        </button>

        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
          <Calendar className="h-4 w-4" />
          Sort by: Schedule of return date
        </button>
      </div>
    </div>
  );
}
