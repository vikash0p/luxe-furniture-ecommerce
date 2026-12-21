'use client';
import { useGetWishlistQuery } from '@/reducer/features/wishlist/wishlistApi';
import { useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import React from 'react';
import LoadingContainer from '../reusableComponents/LoadingContainer';
import EmptyWishlist from './EmptyWishlist';
import { FiHeart } from 'react-icons/fi';
import WishListCard from './WishListCard';

interface WishlistItem {
  id: string;
  productId: string;
  title: string;
  image: string;
  price: number;
  color: string;
  addedAt: string;
}

const WishListContainer = () => {
  const user = useAppSelector((state: RootState) => state.auth.user);
  const userId = user?._id ?? '';
  const { data, isLoading, isError, refetch } = useGetWishlistQuery(userId, {
    skip: !userId,
  });

  if (!userId) {
    return <EmptyWishlist isAuthenticated={false} />;
  }

  if (isLoading) {
    return <LoadingContainer />;
  }

  if (isError) {
    return (
      <section className="mx-auto my-12 max-w-3xl rounded-xl border border-rose-200 bg-rose-50 px-5 py-6 text-sm text-rose-800" role="alert">
        <p>We couldn&apos;t load your wishlist. Please try again.</p>
        <button type="button" onClick={() => refetch()} className="mt-3 rounded-md bg-white px-4 py-2 font-semibold text-rose-800 hover:bg-rose-100">
          Try again
        </button>
      </section>
    );
  }

  if (!data?.items?.length) {
    return <EmptyWishlist />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-gray-900 sm:text-3xl">
          <FiHeart className="text-rose-500" />
          My Wishlist ({data.items.length})
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.items.map((item: WishlistItem) => (
          <div key={item.id}>
            <WishListCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishListContainer;
