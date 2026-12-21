'use client';
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Calendar,
  Clock,
  Package,
  CreditCard,
  Truck,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { format } from 'date-fns';
import { useViewOrderDetails } from '@/src/hooks/useViewOrderDetails';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import BaseLinkButton from '../utils-components/button-components/BaseLinkButton';

const statusIcons = {
  Pending: <Clock className="h-4 w-4 text-amber-500" />,
  Delivered: <CheckCircle className="h-4 w-4 text-green-500" />,
  Cancelled: <XCircle className="h-4 w-4 text-red-500" />,
  Processing: <AlertCircle className="h-4 w-4 text-yellow-500" />,
  Shipped: <Truck className="h-4 w-4 text-blue-500" />,
};

const ViewOrderSingleDetails: React.FC = () => {
  const { order, isLoading, error } = useViewOrderDetails();
  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8">
        <Skeleton className="mb-6 h-10 w-1/3 bg-gray-500" />
        <div className="grid gap-6">
          <Skeleton className="h-80 w-full bg-gray-500" />
          <Skeleton className="h-40 w-full bg-gray-500" />
          <Skeleton className="h-40 w-full bg-gray-500" />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <Card className="p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <XCircle className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">Order not found</h3>
          <p className="mt-2 text-sm text-gray-500">
            We couldn&apos;t find this order. Please check the order ID and try again.
          </p>
          <BaseLinkButton
            href="/orders"
            className="mt-6"
            buttonLinkChildren="View all orders"
            ariaLabel="view all orders"
            variant="default"
            size="default"
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Order Details</h1>
        <BaseLinkButton
          href="/orders"
          className=""
          buttonLinkChildren="Back to orders"
          ariaLabel="Back to order Products"
          variant="outline"
          size="default"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle>Order #{order._id.slice(-8).toUpperCase()}</CardTitle>
              <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(order.createdAt), 'MMMM do, yyyy')}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {format(new Date(order.createdAt), 'h:mm a')}
                </div>
              </div>
            </div>
            <Badge
              variant={
                order.status === 'Delivered'
                  ? 'default'
                  : order.status === 'Cancelled'
                    ? 'destructive'
                    : 'secondary'
              }
              className="gap-1"
            >
              {statusIcons[order.status as keyof typeof statusIcons]}
              {order.status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="flex items-center gap-1">
              <Package className="h-4 w-4" />
              {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <CreditCard className="h-4 w-4" />
              {order.paymentMethod}
            </Badge>
          </div>

          <Separator />

          <div>
            <h3 className="mb-3 font-medium">Shipping Information</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border p-4">
                <div className="mb-2 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <h4 className="font-medium">Shipping Address</h4>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>{order.shippingAddress?.name}</p>
                  <p>{order.shippingAddress?.street}</p>
                  <p>
                    {order.shippingAddress?.city}, {order.shippingAddress?.state}{' '}
                    {order.shippingAddress?.postalCode}
                  </p>
                  <p>{order.shippingAddress?.country}</p>
                  {order?.shippingAddress?.mobile && (
                    <p className="mt-2">Phone: {order.shippingAddress.mobile}</p>
                  )}
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <div className="mb-2 flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <h4 className="font-medium">Payment Method</h4>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p className="capitalize">{order.paymentMethod}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="mb-3 font-medium">Order Items</h3>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row"
                >
                  <div className="relative h-24 w-24 overflow-hidden rounded-md">
                    <Image
                      src={item.productId.image}
                      alt={item.productId.title}
                      fill
                      sizes="(max-width: 640px) 96px, 128px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">{item.productId.title}</p>
                        <p className="text-sm text-muted-foreground">{item.productId.brand}</p>
                      </div>
                      <p className="shrink-0 font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      <p>Qty: {item.quantity}</p>
                      <p>Color: {item.color || 'N/A'}</p>
                    </div>
                    <div className="mt-2">
                      <Badge variant="outline" className="mr-2">
                        {item.productId.category}
                      </Badge>
                      <Badge variant="outline">Rating: {item.productId.rating} ★</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Separator />
            <div className="flex justify-end gap-5 text-lg font-bold">
              <span>Total</span>
              <span>
                {' '}
                $
                {order.totalAmount.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="container m-auto flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row">
          <div className="text-sm text-muted-foreground">
            <p className="mb-2">Need help with your order?</p>
            <BaseLinkButton
              href="/contact"
              variant="outline"
              size="default"
              buttonLinkChildren="Contact Customer Support"
              ariaLabel="Contact Customer support"
            />
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ViewOrderSingleDetails;
