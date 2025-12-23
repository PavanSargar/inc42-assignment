import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Order, OrdersState } from './order.interface';

const initialState: OrdersState = {
  orders: [],
  filteredOrders: [],
  searchQuery: '',
  sortBy: null,
  isLoading: false,
  error: null,
};

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.orders = action.payload;
      state.filteredOrders = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.filteredOrders = filterAndSortOrders(
        state.orders,
        action.payload,
        state.sortBy
      );
    },
    setSortBy: (state, action: PayloadAction<'name' | 'company' | null>) => {
      state.sortBy = action.payload;
      state.filteredOrders = filterAndSortOrders(
        state.orders,
        state.searchQuery,
        action.payload
      );
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

function filterAndSortOrders(
  orders: Order[],
  searchQuery: string,
  sortBy: 'name' | 'company' | null
): Order[] {
  let result = [...orders];

  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    result = result.filter((order) =>
      order.customer.name.toLowerCase().includes(query)
    );
  }

  if (sortBy === 'name') {
    result.sort((a, b) => a.customer.name.localeCompare(b.customer.name));
  } else if (sortBy === 'company') {
    result.sort((a, b) => a.products[0].name.localeCompare(b.products[0].name));
  }

  return result;
}

export const { setOrders, setSearchQuery, setSortBy, setLoading, setError } =
  ordersSlice.actions;

