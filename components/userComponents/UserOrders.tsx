'use client';
import React from 'react';
import SettingAnimatedCard from './UserSetting/SettingAnimatedCard';
import { FiClock, FiShoppingBag, FiTruck } from 'react-icons/fi';
import { useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import { useGetUserOrdersQuery } from '@/reducer/features/order/orderApi';
import OrderHistory from '@/components/OrderComponents/OrderHistory';

const UserOrders = () => {
  const { user } = useAppSelector((state: RootState) => state.auth);
  const userId = user?._id ?? '';
  const { data, isLoading, isFetching, isError, refetch } = useGetUserOrdersQuery(userId, {
    skip: !userId,
  });
  const orders = data?.orders ?? [];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <SettingAnimatedCard key="total-orders" className="flex items-center">
          <div className="rounded-full bg-blue-100 p-3">
            <FiShoppingBag className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Orders</p>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{orders.length}</h3>
          </div>
        </SettingAnimatedCard>

        <SettingAnimatedCard key="pending" className="flex items-center">
          <div className="rounded-full bg-yellow-100 p-3">
            <FiClock className="h-6 w-6 text-yellow-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Pending</p>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
              {orders.filter((value) => value.status === 'Pending').length}
            </h3>
          </div>
        </SettingAnimatedCard>

        <SettingAnimatedCard key="delivered" className="flex items-center">
          <div className="rounded-full bg-green-100 p-3">
            <FiTruck className="h-6 w-6 text-green-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Delivered</p>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
              {orders.filter((value) => value.status === 'Delivered').length}
            </h3>
          </div>
        </SettingAnimatedCard>
      </div>

      {/* Recent Orders */}

      <OrderHistory
        orders={data?.orders}
        isLoading={isLoading || isFetching}
        isError={isError}
        onRetry={() => refetch()}
      />
    </div>
  );
};

export default UserOrders;
