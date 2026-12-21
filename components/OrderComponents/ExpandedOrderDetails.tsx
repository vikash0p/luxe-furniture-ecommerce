'use client';

import React from 'react';
import { CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { OrderDetails } from '@/src/types/orderType';

interface ExpandedOrderDetailsProps {
  order: OrderDetails;
  getStatusProgress: (status: string) => number;
}

const ExpandedOrderDetails: React.FC<ExpandedOrderDetailsProps> = ({
  order,
  getStatusProgress,
}) => {
  const progress = getStatusProgress(order.status);

  return (
    <>
      <div className="px-4 py-4 sm:px-6">
        {order.status === 'Cancelled' ? (
          <p className="text-sm font-medium text-red-700">This order was cancelled.</p>
        ) : progress > 0 ? (
          <>
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-gray-700">Order progress</span>
              <span className="text-xs text-gray-500">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="mt-2 flex justify-between text-[11px] text-gray-500 sm:text-xs">
              <span>Placed</span>
              <span>Processing</span>
              <span>Shipped</span>
              <span>Delivered</span>
            </div>
          </>
        ) : (
          <p className="text-sm text-gray-600">Progress updates are unavailable for this order.</p>
        )}
      </div>

      <Separator />
      <CardContent className="max-h-[28rem] overflow-y-auto p-4 sm:p-6">
        <div className="space-y-5">
          {order.items.map((item) => (
            <div key={item._id} className="flex min-w-0 flex-col gap-3 sm:flex-row sm:gap-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                <Image
                  fill
                  src={item.productId.image}
                  alt={item.productId.title}
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <h3 className="min-w-0 flex-1 text-sm font-medium text-gray-900">
                    {item.productId.title}
                  </h3>
                  <p className="text-sm font-semibold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
                  <span>Qty: {item.quantity}</span>
                  {item.color && <span>Color: {item.color}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </>
  );
};

export default ExpandedOrderDetails;
