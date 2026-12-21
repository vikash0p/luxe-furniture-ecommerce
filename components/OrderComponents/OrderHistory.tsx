'use client';

import React, { useState } from 'react';
import { OrderDetails } from '@/src/types/orderType';
import OrderHistoryLoading from './OrderHistoryLoading';
import EmptyOrderState from './EmptyOrderState';
import OrderHistoryHeader from './OrderHistoryHeader';
import OrderHistoryCard from './OrderHistoryCard';

interface OrderCardProps {
  orders: OrderDetails[] | undefined;
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
}

const OrderHistory: React.FC<OrderCardProps> = ({ orders, isLoading, isError, onRetry }) => {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const toggleOrderExpand = (orderId: string) => {
    setExpandedOrder((current) => (current === orderId ? null : orderId));
  };

  const getStatusProgress = (status: string) => {
    switch (status) {
      case 'Pending':
        return 25;
      case 'Processing':
        return 50;
      case 'Shipped':
        return 75;
      case 'Delivered':
        return 100;
      default:
        return 0;
    }
  };

  if (isLoading) {
    return <OrderHistoryLoading />;
  }

  return (
    <div className="mx-auto w-full max-w-6xl py-4 sm:py-6">
      <OrderHistoryHeader />
      {isError ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-5 py-6 text-sm text-red-800"
        >
          <p>We couldn&apos;t load your orders. Please try again.</p>
          {onRetry && (
            <button type="button" onClick={onRetry} className="mt-3 rounded-md bg-white px-4 py-2 font-semibold text-red-800 hover:bg-red-100">
              Try again
            </button>
          )}
        </div>
      ) : !orders || orders.length === 0 ? (
        <EmptyOrderState />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderHistoryCard
              key={order._id}
              order={order}
              expandedOrder={expandedOrder}
              toggleOrderExpand={toggleOrderExpand}
              getStatusProgress={getStatusProgress}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
