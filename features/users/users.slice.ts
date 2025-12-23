import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { User, UsersState } from './user.interface';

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
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
      state.filteredUsers = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.filteredUsers = filterAndSortUsers(
        state.users,
        action.payload,
        state.sortBy
      );
    },
    setSortBy: (state, action: PayloadAction<'name' | 'company' | null>) => {
      state.sortBy = action.payload;
      state.filteredUsers = filterAndSortUsers(
        state.users,
        state.searchQuery,
        action.payload
      );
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

function filterAndSortUsers(
  users: User[],
  searchQuery: string,
  sortBy: 'name' | 'company' | null
): User[] {
  let result = [...users];

  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    result = result.filter((user) => user.name.toLowerCase().includes(query));
  }

  if (sortBy === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'company') {
    result.sort((a, b) => a.company.name.localeCompare(b.company.name));
  }

  return result;
}

export const {
  setUsers,
  setSearchQuery,
  setSortBy,
  setSelectedUser,
  setLoading,
  setError,
} = usersSlice.actions;
