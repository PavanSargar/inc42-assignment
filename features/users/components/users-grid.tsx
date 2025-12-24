'use client';

import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch, RootState } from '@/lib/store';

import type { User } from '../user.interface';
import { selectFilteredUsers, setSelectedUser, setUsers } from '../users.slice';
import { UserCard } from './user-card';
import { UserModal } from './user-modal';

interface UsersGridProps {
  initialUsers: User[];
}

export function UsersGrid({ initialUsers }: UsersGridProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedUser, isLoading, error } = useSelector(
    (state: RootState) => state.users
  );
  const filteredUsers = useSelector(selectFilteredUsers);

  useEffect(() => {
    dispatch(setUsers(initialUsers));
  }, [dispatch, initialUsers]);

  const handleUserClick = (user: User) => {
    dispatch(setSelectedUser(user));
  };

  const handleCloseModal = () => {
    dispatch(setSelectedUser(null));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="text-red-500 mb-4">
          <svg
            className="h-12 w-12 mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Error Loading Data
        </h3>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => handleUserClick(user)}
          />
        ))}
      </div>

      <UserModal
        user={selectedUser}
        isOpen={!!selectedUser}
        onClose={handleCloseModal}
      />
    </>
  );
}
