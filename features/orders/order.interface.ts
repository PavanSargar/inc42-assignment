export type OrderStatus =
  | 'draft'
  | 'active'
  | 'upcoming'
  | 'completed'
  | 'overTime';

export type OrderSource = 'website' | 'inStore';

export interface OrderCustomer {
  id: string;
  name: string;
  source: OrderSource;
  avatar?: string;
}

export interface OrderProduct {
  name: string;
  quantity: number;
}

export interface OrderTimeline {
  startDate: string;
  endDate: string;
}

export interface Order {
  id: string;
  orderNumber: number;
  status: OrderStatus;
  products: OrderProduct[];
  timeline: OrderTimeline;
  customer: OrderCustomer;
}

export interface OrdersState {
  orders: Order[];
  filteredOrders: Order[];
  searchQuery: string;
  sortBy: 'name' | 'company' | null;
  isLoading: boolean;
  error: string | null;
}

