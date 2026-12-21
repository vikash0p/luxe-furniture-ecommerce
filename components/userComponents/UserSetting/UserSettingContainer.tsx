'use client';

import Link from 'next/link';
import { FiMail, FiPhone, FiUser } from 'react-icons/fi';
import { useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';

export default function UserSettingContainer() {
  const user = useAppSelector((state: RootState) => state.auth.user);

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Account details</h2>
        <p className="mt-1 text-sm text-gray-600">
          Your account information currently available to this page.
        </p>
      </div>

      <dl className="divide-y divide-gray-100">
        <div className="flex items-start gap-3 py-4">
          <FiUser aria-hidden="true" className="mt-1 shrink-0 text-gray-500" />
          <div>
            <dt className="text-sm text-gray-500">Name</dt>
            <dd className="mt-1 break-words font-medium text-gray-900">
              {user?.name || 'Not provided'}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-3 py-4">
          <FiMail aria-hidden="true" className="mt-1 shrink-0 text-gray-500" />
          <div className="min-w-0">
            <dt className="text-sm text-gray-500">Email</dt>
            <dd className="mt-1 break-all font-medium text-gray-900">
              {user?.email || 'Not provided'}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-3 py-4">
          <FiPhone aria-hidden="true" className="mt-1 shrink-0 text-gray-500" />
          <div>
            <dt className="text-sm text-gray-500">Phone</dt>
            <dd className="mt-1 font-medium text-gray-900">
              {user?.phone ? String(user.phone) : 'Not provided'}
            </dd>
          </div>
        </div>
      </dl>

      <p className="mt-4 border-t border-gray-100 pt-4 text-sm text-gray-600">
        Need to update your account information?{' '}
        <Link
          href="/contact"
          className="font-medium text-rose-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          Contact support
        </Link>
        .
      </p>
    </section>
  );
}
