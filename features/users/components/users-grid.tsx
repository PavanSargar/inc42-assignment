'use client';

import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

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
  const { selectedUser } = useSelector(selectUsers);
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
