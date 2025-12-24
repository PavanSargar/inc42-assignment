'use client';

import { Search } from 'lucide-react';

import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface UsersFilterProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  sortBy: 'name' | 'company' | null;
  onSortChange: (value: 'name' | 'company' | null) => void;
}

export function UsersFilter({
  searchValue,
  onSearchChange,
  sortBy,
  onSortChange,
}: UsersFilterProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6 shadow-sm">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[250px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
          <Input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name..."
            className="pl-10 h-10"
          />
        </div>

        <Select
          value={sortBy || undefined}
          onValueChange={(value) => {
            onSortChange(value as 'name' | 'company');
          }}
        >
          <SelectTrigger className="w-[180px] h-10">
            <SelectValue placeholder="Sort by..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Sort by Name</SelectItem>
            <SelectItem value="company">Sort by Company</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
