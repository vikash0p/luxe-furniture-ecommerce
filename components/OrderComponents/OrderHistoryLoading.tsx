import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const OrderHistoryLoading = () => (
  <div role="status" aria-label="Loading orders" className="mx-auto w-full max-w-6xl py-4 sm:py-6">
    <Skeleton className="mb-5 h-8 w-48" />
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <Card key={item} className="overflow-hidden">
          <CardHeader className="space-y-3 p-4 sm:p-6">
            <Skeleton className="h-6 w-40" />
            <div className="flex flex-wrap gap-3">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-24" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4 p-4 sm:p-6">
            <Skeleton className="h-2 w-full" />
            <Skeleton className="h-20 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
    <span className="sr-only">Loading your orders</span>
  </div>
);

export default OrderHistoryLoading;
