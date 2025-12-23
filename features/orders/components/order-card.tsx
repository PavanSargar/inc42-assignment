import {
  AlertTriangle,
  Bell,
  CheckCircle,
  ChevronRight,
  FileText,
  Zap,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import type { Order, OrderStatus } from '../order.interface';
import {
  formatDate,
  getStatusBorderColor,
  getStatusColor,
  getStatusLabel,
  getTimelineProgress,
} from '../order.utils';

interface OrderCardProps {
  order: Order;
  onClick?: () => void;
}

function getStatusIcon(status: OrderStatus) {
  const icons = {
    draft: FileText,
    active: Zap,
    upcoming: Bell,
    completed: CheckCircle,
    overTime: AlertTriangle,
  };

  const Icon = icons[status];
  return <Icon className="h-4 w-4" />;
}

export function OrderCard({ order, onClick }: OrderCardProps) {
  const progress = getTimelineProgress(
    order.timeline.startDate,
    order.timeline.endDate
  );
  const initials = order.customer.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={cn(
        'relative bg-white rounded-lg p-4 border-b-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer',
        getStatusBorderColor(order.status)
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">
            #{order.orderNumber}
          </span>
          <div
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium',
              getStatusColor(order.status)
            )}
          >
            {getStatusIcon(order.status)}
            <span>{getStatusLabel(order.status)}</span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-900 font-medium">
          {order.products.map((product, index) => (
            <span key={index}>
              {product.name} ({product.quantity}x)
              {index < order.products.length - 1 ? '; ' : ''}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-600 mb-2">
          <span>{formatDate(order.timeline.startDate)}</span>
          <span>{formatDate(order.timeline.endDate)}</span>
        </div>
        <div className="relative h-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={cn(
              'absolute left-0 top-0 h-full rounded-full transition-all',
              order.status === 'overTime'
                ? 'bg-red-400'
                : order.status === 'active'
                  ? 'bg-cyan-400'
                  : order.status === 'completed'
                    ? 'bg-emerald-400'
                    : order.status === 'upcoming'
                      ? 'bg-amber-400'
                      : 'bg-gray-400'
            )}
            style={{ width: `${progress}%` }}
          />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-800 rounded-full border-2 border-white" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-800 rounded-full border-2 border-white" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white text-xs font-semibold">
            {initials}
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900">
              {order.customer.name}
            </div>
            <div className="text-xs text-gray-500 capitalize">
              Via{' '}
              {order.customer.source === 'inStore' ? 'In-store' : 'Website'}
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ChevronRight className="h-5 w-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
}

