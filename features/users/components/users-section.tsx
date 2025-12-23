'use client';

import { useDispatch, useSelector } from 'react-redux';

import { FilterBar } from '@/components/filter-bar';

import type { AppDispatch, RootState } from '@/lib/store';

import type { User } from '../user.interface';
import { setSearchQuery, setSortBy } from '../users.slice';
import { UsersGrid } from './users-grid';

interface UsersSectionProps {
  initialUsers: User[];
}

export function UsersSection({ initialUsers }: UsersSectionProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { searchQuery, sortBy, filteredUsers } = useSelector(
    (state: RootState) => state.users
  );

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handleSortChange = (value: 'name' | 'company' | null) => {
    dispatch(setSortBy(value));
  };

  return (
    <>
      <FilterBar
        searchValue={searchQuery}
        onSearchChange={handleSearchChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        totalCount={filteredUsers.length}
      />
      <UsersGrid initialUsers={initialUsers} />
    </>
  );
}
