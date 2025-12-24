'use client';

import { Building2, CheckCircle2, Mail, MapPin, XCircle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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
  const isActive = user.id % 2 === 0;

  return (
    <div
      className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-start gap-4">
          <div
            className={`w-14 h-14 flex-shrink-0 rounded-full bg-gradient-to-br ${colors[colorIndex]} flex items-center justify-center text-white text-lg font-semibold group-hover:scale-105 transition-transform`}
          >
            {initials}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
              {user.name}
            </h3>
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              <Building2 className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{user.company.name}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2.5 text-sm text-gray-600">
            <Mail className="h-4 w-4 flex-shrink-0 text-gray-400" />
            <span className="truncate">{user.email}</span>
          </div>

          <div className="flex items-center gap-2.5 text-sm text-gray-600">
            <MapPin className="h-4 w-4 flex-shrink-0 text-gray-400" />
            <span className="truncate">{user.address.city}</span>
          </div>
        </div>

        <div>
          {isActive ? (
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
              Active
            </Badge>
          ) : (
            <Badge
              variant="secondary"
              className="bg-gray-100 text-gray-600 hover:bg-gray-100"
            >
              <XCircle className="h-3.5 w-3.5 mr-1" />
              Inactive
            </Badge>
          )}
        </div>

        <Button className="w-full" size="default">
          View Details
        </Button>
      </div>
    </div>
  );
}
