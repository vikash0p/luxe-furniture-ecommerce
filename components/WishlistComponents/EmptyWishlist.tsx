'use client';

import Link from 'next/link';
import { FiHeart } from 'react-icons/fi';

const EmptyWishlist = ({ isAuthenticated = true }: { isAuthenticated?: boolean }) => (
  <section
    className="flex min-h-[50vh] flex-col items-center justify-center px-4 py-16 text-center"
    aria-labelledby="empty-wishlist-title"
  >
    <div className="mb-6 rounded-full bg-rose-50 p-5 text-rose-600">
      <FiHeart className="h-10 w-10" aria-hidden="true" />
    </div>
    <h1 id="empty-wishlist-title" className="text-2xl font-bold text-gray-900 sm:text-3xl">
      {isAuthenticated ? 'Your wishlist is empty' : 'Sign in to view your wishlist'}
    </h1>
    <p className="mt-3 max-w-md text-gray-600">
      {isAuthenticated
        ? 'Save your favorite items here to keep them handy for later.'
        : 'Your saved favorites are connected to your account. Sign in to pick up where you left off.'}
    </p>
    <Link
      href={isAuthenticated ? '/products' : '/login'}
      className="mt-7 inline-flex min-h-11 items-center justify-center rounded-lg bg-rose-600 px-6 py-3 font-medium text-white transition-colors hover:bg-rose-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
    >
      {isAuthenticated ? 'Explore products' : 'Sign in'}
    </Link>
  </section>
);

export default EmptyWishlist;
