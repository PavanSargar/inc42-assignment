import {
  createSelector,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';

import { RootState } from '@/lib/store/store';

import type { User, UsersState } from './user.interface';

export const UsersFeatureKey = 'users';

const initialState: UsersState = {
  users: [],
  searchQuery: '',
  sortBy: null,
  selectedUser: null,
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
  },
});

export const { setUsers, setSearchQuery, setSortBy, setSelectedUser } =
  usersSlice.actions;

export const selectUsers = (state: RootState) => state[UsersFeatureKey];

export const selectFilteredUsers = createSelector(
  [
    (state: RootState) => state.users.users,
    (state: RootState) => state.users.searchQuery,
    (state: RootState) => state.users.sortBy,
  ],
  (users, searchQuery, sortBy) => {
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
);
