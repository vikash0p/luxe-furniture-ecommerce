'use client';

import React from 'react';
import { Calendar, Clock, Package, CreditCard, ChevronDown, ChevronUp } from 'lucide-react';
import { format, isValid } from 'date-fns';
import { Card, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ExpandedOrderDetails from './ExpandedOrderDetails';
import OrderHistoryFooter from './OrderHistoryFooter';
import { OrderDetails } from '@/src/types/orderType';

interface OrderHistoryCardProps {
  order: OrderDetails;
  expandedOrder: string | null;
  toggleOrderExpand: (orderId: string) => void;
  getStatusProgress: (status: string) => number;
}

const OrderHistoryCard: React.FC<OrderHistoryCardProps> = ({
  order,
  expandedOrder,
  toggleOrderExpand,
  getStatusProgress,
}) => {
  const isExpanded = expandedOrder === order._id;
  const createdAt = new Date(order.createdAt);
  const formattedDate = isValid(createdAt) ? format(createdAt, 'MMM dd, yyyy') : 'Date unavailable';
  const formattedTime = isValid(createdAt) ? format(createdAt, 'h:mm a') : '';

  return (
    <Card className="overflow-hidden border border-gray-200 shadow-sm">
      <CardHeader className="p-0">
        <button
          type="button"
          onClick={() => toggleOrderExpand(order._id)}
          aria-expanded={isExpanded}
          aria-controls={`order-details-${order._id}`}
          className={`flex w-full flex-col gap-4 p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 sm:p-6 md:flex-row md:items-center md:justify-between ${
            isExpanded ? 'bg-rose-50/60' : 'bg-gray-50 hover:bg-gray-100'
          }`}
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-base font-semibold sm:text-lg">
                Order #{order._id.slice(-6).toUpperCase()}
              </span>
              <Badge
                variant={
                  order.status === 'Delivered'
                    ? 'default'
                    : order.status === 'Cancelled'
                      ? 'destructive'
                      : 'secondary'
                }
              >
                {order.status}
              </Badge>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600">
              <span className="inline-flex items-center gap-1">
                <Calendar aria-hidden="true" className="h-4 w-4" />
                {formattedDate}
              </span>
              {formattedTime && (
                <span className="inline-flex items-center gap-1">
                  <Clock aria-hidden="true" className="h-4 w-4" />
                  {formattedTime}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="flex items-center gap-1">
              <Package aria-hidden="true" className="h-4 w-4" />
              {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <CreditCard aria-hidden="true" className="h-4 w-4" />
              {order.paymentMethod}
            </Badge>
            <span className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-rose-700 md:ml-0">
              {isExpanded ? 'Hide details' : 'View details'}
              {isExpanded ? (
                <ChevronUp aria-hidden="true" className="h-4 w-4" />
              ) : (
                <ChevronDown aria-hidden="true" className="h-4 w-4" />
              )}
            </span>
          </div>
        </button>
      </CardHeader>

      <div id={`order-details-${order._id}`} hidden={!isExpanded}>
        {isExpanded && <ExpandedOrderDetails order={order} getStatusProgress={getStatusProgress} />}
      </div>

      <Separator />
      <OrderHistoryFooter status={order.status} amount={order.totalAmount} />
    </Card>
  );
};

export default OrderHistoryCard;
