'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';
import UserOverview from './UserOverview';
import UserOrders from './UserOrders';
import UserSettingContainer from './UserSetting/UserSettingContainer';
import UserCard from './UserCard';

const UserContainer = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const user = useAppSelector((state: RootState) => state.auth.user);

  if (!user?._id) {
    return (
      <section className="flex min-h-[55vh] flex-col items-center justify-center px-4 py-12 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">Your account, all in one place</h1>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
          Sign in to view your profile, orders, and saved details.
        </p>
        <Link href="/login" className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-custom-1">
          Sign in
        </Link>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <UserCard setActiveTab={setActiveTab} activeTab={activeTab} />

        <section
          id={`tabpanel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          tabIndex={0}
          className="mt-6 min-w-0 outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
        >
          {activeTab === 'overview' && <UserOverview />}
          {activeTab === 'orders' && <UserOrders />}
          {activeTab === 'settings' && <UserSettingContainer />}
        </section>
      </div>
    </div>
  );
};

export default UserContainer;
