'use client';

import { Building2, Mail, MapPin } from 'lucide-react';

import type { User } from '../user.interface';

interface UserCardProps {
  user: User;
  onClick: () => void;
}

export function UserCard({ user, onClick }: UserCardProps) {
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const colors = [
    'from-cyan-400 to-blue-500',
    'from-purple-400 to-pink-500',
    'from-green-400 to-emerald-500',
    'from-orange-400 to-red-500',
    'from-indigo-400 to-purple-500',
  ];
  const colorIndex = user.id % colors.length;

  return (
    <div
      className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex flex-col items-center text-center">
        <div
          className={`w-16 h-16 rounded-full bg-gradient-to-br ${colors[colorIndex]} flex items-center justify-center text-white text-xl font-semibold mb-4 group-hover:scale-110 transition-transform`}
        >
          {initials}
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {user.name}
        </h3>

        <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
          <Building2 className="h-4 w-4" />
          <span>{user.company.name}</span>
        </div>

        <div className="w-full space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Mail className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{user.email}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{user.address.city}</span>
          </div>
        </div>

        <div className="mt-4 w-full">
          <span
            className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
              user.id % 2 === 0
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {user.id % 2 === 0 ? 'Active' : 'Inactive'}
          </span>
        </div>

        <button className="mt-4 w-full py-2 px-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium">
          View Details
        </button>
      </div>
    </div>
  );
}
