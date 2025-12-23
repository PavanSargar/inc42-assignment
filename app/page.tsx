import { OrderStats } from '@/features/orders/components/order-stats';
import { OrdersGrid } from '@/features/orders/components/orders-grid';

import { PageHeader } from '@/components/page-header';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1600px] mx-auto p-6">
        <PageHeader />
        <OrderStats />
        <OrdersGrid />
      </div>
    </div>
  );
}
