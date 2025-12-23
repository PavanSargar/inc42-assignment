export interface UserAddress {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

export interface UserCompany {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: UserAddress;
  phone: string;
  website: string;
  company: UserCompany;
}

export interface UsersState {
  users: User[];
  filteredUsers: User[];
  searchQuery: string;
  sortBy: 'name' | 'company' | null;
  selectedUser: User | null;
  isLoading: boolean;
  error: string | null;
}
