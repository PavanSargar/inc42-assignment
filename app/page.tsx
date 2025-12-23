import { OrderStats } from '@/features/orders/components/order-stats';
import { OrdersGrid } from '@/features/orders/components/orders-grid';
import { fetchUsers, type User } from '@/features/users';
import { UsersSection } from '@/features/users/components/users-section';

import { PageHeader } from '@/components/page-header';

export default async function Home() {
  let users: User[] = [];
  let error: string | null = null;

  try {
    users = await fetchUsers();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Failed to fetch users';
    console.error('Error fetching users:', error);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1600px] mx-auto p-6">
        <PageHeader />
        <OrderStats />

        {error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800 text-sm">
              Error loading users: {error}. Showing orders instead.
            </p>
          </div>
        ) : null}

        {users.length > 0 ? (
          <UsersSection initialUsers={users} />
        ) : (
          <OrdersGrid />
        )}
      </div>
    </div>
  );
}
