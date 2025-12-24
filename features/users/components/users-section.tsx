'use client';

import { SearchX } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';

import { UsersFilter } from '@/components/users-filter';

import type { AppDispatch, RootState } from '@/lib/store';

import type { User } from '../user.interface';
import { selectFilteredUsers, setSearchQuery, setSortBy } from '../users.slice';
import { UsersGrid } from './users-grid';

interface UsersSectionProps {
  initialUsers: User[];
}

export function UsersSection({ initialUsers }: UsersSectionProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { searchQuery, sortBy } = useSelector(
    (state: RootState) => state.users
  );
  const filteredUsers = useSelector(selectFilteredUsers);

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handleSortChange = (value: 'name' | 'company' | null) => {
    dispatch(setSortBy(value));
  };

  return (
    <>
      <UsersFilter
        searchValue={searchQuery}
        onSearchChange={handleSearchChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
      />
      {filteredUsers.length === 0 && searchQuery ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] text-center">
          <div className="text-gray-400 mb-4">
            <SearchX className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No users found
          </h3>
          <p className="text-gray-600">
            Try adjusting your search to find what you're looking for.
          </p>
        </div>
      ) : (
        <UsersGrid initialUsers={initialUsers} />
      )}
    </>
  );
}
