'use client';

import { useEffect } from 'react';

import { AlertTriangle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';

import { Spinner } from '@/components/spinner';
import { Button } from '@/components/ui/button';

import type { AppDispatch } from '@/lib/store';

import type { User } from '../user.interface';
import {
  selectFilteredUsers,
  selectUsers,
  setSelectedUser,
  setUsers,
} from '../users.slice';
import { UserCard } from './user-card';
import { UserModal } from './user-modal';

interface UsersGridProps {
  initialUsers: User[];
}

export function UsersGrid({ initialUsers }: UsersGridProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedUser, isLoading, error } = useSelector(selectUsers);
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
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="rounded-full bg-red-100 p-3 mb-4">
          <AlertTriangle className="h-10 w-10 text-red-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Error Loading Data
        </h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <Button onClick={() => window.location.reload()} variant="default">
          Retry
        </Button>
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
