'use client';

import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch, RootState } from '@/lib/store';

import { MOCK_ORDERS } from '../order.constants';
import type { Order } from '../order.interface';
import { setOrders } from '../orders.slice';
import { OrderCard } from './order-card';

export function OrdersGrid() {
  const dispatch = useDispatch<AppDispatch>();
  const { filteredOrders, isLoading } = useSelector(
    (state: RootState) => state.orders
  );
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    dispatch(setOrders(MOCK_ORDERS));
  }, [dispatch]);

  const handleCardClick = (order: Order) => {
    setSelectedOrder(order);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {filteredOrders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          onClick={() => handleCardClick(order)}
        />
      ))}
    </div>
  );
}
