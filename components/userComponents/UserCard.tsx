'use client';
import React from 'react';
import { FiUser, FiShoppingCart, FiHeart, FiPackage, FiMail } from 'react-icons/fi';
import { cn } from '@/lib/utils';
import { useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import { useGetCartQuery } from '@/reducer/features/cart/cartApi';
import { useGetWishlistQuery } from '@/reducer/features/wishlist/wishlistApi';
import { useGetUserOrdersQuery } from '@/reducer/features/order/orderApi';

type Props = {
  setActiveTab: (tab: string) => void;
  activeTab: string;
};

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'orders', label: 'Orders' },
  { id: 'settings', label: 'Settings' },
];

export default function UserCard({ setActiveTab, activeTab }: Props) {
  const { user } = useAppSelector((state: RootState) => state.auth);

  const userId = user?._id ?? '';
  const { data } = useGetCartQuery(userId, { skip: !userId });
  const { data: wishlist } = useGetWishlistQuery(userId, { skip: !userId });
  const { data: orderData } = useGetUserOrdersQuery(userId, { skip: !userId });

  const orderCount = orderData?.orders?.length || 0;

  const wishlistCount = wishlist?.items?.length || 0;

  const cartCount = data?.items?.length || 0;

  const statItems = [
    {
      label: 'Cart Items',
      value: cartCount,
      icon: <FiShoppingCart className="text-lg" />,
    },
    {
      label: 'Wishlist',
      value: wishlistCount,
      icon: <FiHeart className="text-lg" />,
    },
    {
      label: 'Orders',
      value: orderCount,
      icon: <FiPackage className="text-lg" />,
    },
  ];

  return (
    <div
      className="flex w-full flex-col items-start gap-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row"
    >
      {/* User Info */}
      <div className="flex w-full flex-col items-center gap-4 sm:flex-row lg:w-auto">
        <div
          aria-hidden="true"
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-rose-100 text-3xl font-semibold uppercase text-rose-700 sm:h-24 sm:w-24"
        >
          {user?.name?.charAt(0)?.toUpperCase() || <FiUser className="text-3xl" />}
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-semibold text-gray-800">{user?.name || 'User'}</h2>
          {user?.email && (
            <p className="mt-1 flex items-center justify-center text-sm text-gray-600 sm:justify-start">
              <FiMail aria-hidden="true" className="mr-1.5 flex-shrink-0" />
              <span className="max-w-[180px] truncate md:max-w-none">{user.email}</span>
            </p>
          )}
          {user?.phone && (
            <a
              href={`tel:${user.phone}`}
              className="mt-1 flex items-center justify-center text-sm text-pink-600 transition-colors hover:text-pink-700 sm:justify-start"
            >
              {user.phone}
            </a>
          )}
        </div>
      </div>

      {/* Tab Nav + Stats */}
      <div className="w-full flex-1">
        {/* Tabs */}
        <div className="mb-6 flex flex-wrap border-b border-gray-200" role="tablist">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'relative px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2 sm:text-base',
                activeTab === tab.id ? 'text-pink-600' : 'text-gray-500 hover:text-pink-600',
              )}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              tabIndex={activeTab === tab.id ? 0 : -1}
              aria-controls={`tabpanel-${tab.id}`}
              onKeyDown={(event) => {
                const currentIndex = tabs.findIndex((item) => item.id === activeTab);
                let nextIndex = currentIndex;
                if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
                if (event.key === 'ArrowLeft')
                  nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
                if (nextIndex !== currentIndex) {
                  event.preventDefault();
                  setActiveTab(tabs[nextIndex].id);
                  document.getElementById(`tab-${tabs[nextIndex].id}`)?.focus();
                }
              }}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600"
                />
              )}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statItems.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-gray-50 p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                  <div className="mt-1 text-xs text-gray-600">{stat.label}</div>
                </div>
                <div className="rounded-full bg-pink-100 p-2 text-pink-600">{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
