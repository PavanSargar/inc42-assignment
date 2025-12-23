import type { OrderStatus } from './order.interface';

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'short' });
  const time = date.toLocaleString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return `${day} ${month}, ${time.toLowerCase()}`;
}

export function getTimelineProgress(
  startDate: string,
  endDate: string
): number {
  const now = new Date().getTime();
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();

  if (now < start) return 0;
  if (now > end) return 100;

  const total = end - start;
  const elapsed = now - start;

  return Math.round((elapsed / total) * 100);
}

export function getStatusColor(status: OrderStatus): string {
  const colors: Record<OrderStatus, string> = {
    draft: 'bg-gray-100 text-gray-700',
    active: 'bg-cyan-100 text-cyan-700',
    upcoming: 'bg-amber-100 text-amber-700',
    completed: 'bg-emerald-100 text-emerald-700',
    overTime: 'bg-red-100 text-red-700',
  };

  return colors[status];
}

export function getStatusBorderColor(status: OrderStatus): string {
  const colors: Record<OrderStatus, string> = {
    draft: 'border-gray-300',
    active: 'border-cyan-400',
    upcoming: 'border-amber-400',
    completed: 'border-emerald-400',
    overTime: 'border-red-400',
  };

  return colors[status];
}

export function getStatusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    draft: 'Draft',
    active: 'Active',
    upcoming: 'Upcoming',
    completed: 'Completed',
    overTime: 'Over Time',
  };

  return labels[status];
}

