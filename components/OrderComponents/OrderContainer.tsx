'use client';
import { useGetUserOrdersQuery } from '@/reducer/features/order/orderApi';
import { useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import OrderHistory from './OrderHistory';
import EmptyOrderState from './EmptyOrderState';

const OrderContainer = () => {
  const { user } = useAppSelector((state: RootState) => state.auth);
  const userId = user?._id ?? '';
  const { data, isLoading, isFetching, isError, refetch } = useGetUserOrdersQuery(userId, {
    skip: !userId,
  });

  if (!userId) {
    return <EmptyOrderState isAuthenticated={false} />;
  }

  return (
    <OrderHistory
      orders={data?.orders}
      isLoading={isLoading || isFetching}
      isError={isError}
      onRetry={() => refetch()}
    />
  );
};

export default OrderContainer;
