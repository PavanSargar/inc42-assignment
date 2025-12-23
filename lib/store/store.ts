import { ordersSlice } from '@/features/orders/orders.slice';
import { usersSlice } from '@/features/users/users.slice';
import { configureStore } from '@reduxjs/toolkit';

export const makeStore = () => {
  return configureStore({
    reducer: {
      orders: ordersSlice.reducer,
      users: usersSlice.reducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
