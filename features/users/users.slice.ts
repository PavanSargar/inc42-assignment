import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { RootState } from '@/lib/store/store';

import type { User, UsersState } from './user.interface';

export const UsersFeatureKey = 'users';

const initialState: UsersState = {
  users: [],
  filteredUsers: [],
  searchQuery: '',
  sortBy: null,
  selectedUser: null,
  isLoading: false,
  error: null,
};

export const usersSlice = createSlice({
  name: UsersFeatureKey,
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action: PayloadAction<'name' | 'company' | null>) => {
      state.sortBy = action.payload;
    },
    setSelectedUser: (state, action: PayloadAction<User | null>) => {
      state.selectedUser = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setUsers,
  setSearchQuery,
  setSortBy,
  setSelectedUser,
  setLoading,
  setError,
} = usersSlice.actions;

export const selectUsers = (state: RootState) => state[UsersFeatureKey];

export const selectFilteredUsers = (state: RootState) => {
  let result = [...state.users.users];

  if (state.users.searchQuery) {
    const query = state.users.searchQuery.toLowerCase();
    result = result.filter((user) => user.name.toLowerCase().includes(query));
  }

  if (state.users.sortBy === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.users.sortBy === 'company') {
    result.sort((a, b) => a.company.name.localeCompare(b.company.name));
  }

  return result;
};
