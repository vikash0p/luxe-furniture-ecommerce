'use client';
import React from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { cn } from '@/lib/utils';
import { useRemoveItemFromWishlistMutation } from '@/reducer/features/wishlist/wishlistApi';
import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';
import { useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';

const RemoveFromWishlist = ({ wishlistId }: { wishlistId: string }) => {
  const userId = useAppSelector((state: RootState) => state.auth.user?._id);
  const [removeItemFromWishlist, { isLoading }] = useRemoveItemFromWishlistMutation();

  const removeWishlistItem = async () => {
    try {
      await removeItemFromWishlist({
        wishlistItemId: wishlistId,
        userId,
      }).unwrap();

      ToastSuccess('Item removed from wishlist successfully.');
    } catch {
      ToastError('Failed to remove item from wishlist');
    }
  };
  return (
    <button
      type="button"
      disabled={isLoading}
      className={cn(
        'group rounded-full border border-gray-200 bg-white p-2 shadow transition-colors hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500',
        'disabled:cursor-not-allowed disabled:opacity-50',
      )}
      onClick={removeWishlistItem}
      aria-label="Remove item from wishlist"
      aria-busy={isLoading}
    >
      {isLoading ? (
        <span role="status" aria-label="Removing item">
          <span className="sr-only">Removing item</span>
          <span className="block h-4 w-4 animate-spin rounded-full border-2 border-rose-500 border-t-transparent" />
        </span>
      ) : (
        <FiTrash2 aria-hidden="true" className="h-4 w-4" />
      )}
    </button>
  );
};

export default RemoveFromWishlist;
