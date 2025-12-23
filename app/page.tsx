import { PageHeader } from '@/components';
import { OrdersGrid, OrderStats } from '@/features/orders';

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
