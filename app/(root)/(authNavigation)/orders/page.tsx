import OrderContainer from '@/components/OrderComponents/OrderContainer';
import { OrdersMeta } from '@/src/meta/OrdersMeta';
import React from 'react';

export const metadata = OrdersMeta;
const Order = () => {
  return <OrderContainer />;
};

export default Order;
