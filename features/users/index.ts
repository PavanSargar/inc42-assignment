export {
  usersSlice,
  setUsers,
  setSearchQuery,
  setSortBy,
  setSelectedUser,
  setLoading,
  setError,
} from './users.slice';
export type {
  User,
  UserAddress,
  UserCompany,
  UsersState,
} from './user.interface';
export { fetchUsers } from './user.api';
