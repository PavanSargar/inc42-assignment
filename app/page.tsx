import { fetchUsers, type User } from '@/features/users';
import { UsersSection } from '@/features/users/components/users-section';

export default async function Home() {
  let users: User[] = [];
  let error: string | null = null;

  try {
    users = await fetchUsers();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Failed to fetch users';
    console.error('Error fetching users:', error);
  }

  if (error) {
    throw new Error(error);
  }

  if (users.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg">No users found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1600px] mx-auto p-6">
        <UsersSection initialUsers={users} />
      </div>
    </div>
  );
}
