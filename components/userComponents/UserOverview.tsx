'use client';

import React from 'react';
import ReviewSingleUser from '@/components/ReviewComponents/ReviewSingleUser';

const UserOverview = () => (
  <div className="space-y-6">
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-gray-900">Account overview</h2>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        Manage your profile, review your orders, and keep track of your saved items from this
        account.
      </p>
    </section>
    <ReviewSingleUser />
  </div>
);

export default UserOverview;
