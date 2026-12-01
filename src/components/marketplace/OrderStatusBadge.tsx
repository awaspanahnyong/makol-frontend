import React from 'react';
import { OrderStatus } from '@/types';
import { getOrderStatusConfig } from '@/utils/formatters';

export const OrderStatusBadge: React.FC<{ status: OrderStatus | string }> = ({ status }) => {
  const config = getOrderStatusConfig(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${config.badgeClass}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === 'paid'
            ? 'bg-emerald-500'
            : status === 'pending'
            ? 'bg-amber-500 animate-pulse'
            : 'bg-rose-500'
        }`}
      />
      {config.label}
    </span>
  );
};
