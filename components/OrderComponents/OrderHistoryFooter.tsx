import React from 'react';
import { CardFooter } from '@/components/ui/card';

const OrderHistoryFooter = ({ status, amount }: { status: string; amount: number }) => (
  <CardFooter className="flex flex-col gap-2 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
    <div className="space-y-1">
      <p className="text-sm text-gray-600">Order total</p>
      <p className="text-lg font-semibold text-gray-900">${amount.toFixed(2)}</p>
    </div>
    <p className="text-sm text-gray-600">
      Current status: <span className="font-medium text-gray-900">{status}</span>
    </p>
  </CardFooter>
);

export default OrderHistoryFooter;
