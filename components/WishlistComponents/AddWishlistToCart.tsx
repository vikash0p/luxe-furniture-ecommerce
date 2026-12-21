'use client';
import React, { useState } from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import { cn } from '@/lib/utils'; // Optional: utility for class merging

import { WishListCardProps } from './WishListCard';
import { useAppDispatch, useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import { useAddItemToCartMutation } from '@/reducer/features/cart/cartApi';
import { useRemoveItemFromWishlistMutation } from '@/reducer/features/wishlist/wishlistApi';
import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';
import { resetCartQuantity } from '@/reducer/features/cart/cartSlice';

const AddWishlistToCart: React.FC<WishListCardProps> = ({ item }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state: RootState) => state.auth.user);
  const { quantity } = useAppSelector((state: RootState) => state.cart);

  const [addItemToCart] = useAddItemToCartMutation();
  const [removeItemFromWishlist] = useRemoveItemFromWishlistMutation();
  const [isLoading, setIsLoading] = useState(false); // Loading state

  const handleAddToCart = async () => {
    if (!user?._id) {
      ToastError('Please login to add items to cart.');
      return;
    }

    setIsLoading(true); // Set loading to true
    try {
      // Add item to cart
      await addItemToCart({
        userId: user._id,
        productId: item.productId,
        quantity,
        color: item.color,
      }).unwrap();

      // Remove item from wishlist
      await removeItemFromWishlist({
        wishlistItemId: item.id,
        userId: user._id,
      }).unwrap();

      dispatch(resetCartQuantity());
      ToastSuccess('Item added to cart successfully.');
    } catch {
      ToastError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false); // Set loading to false
    }
  };
  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={isLoading}
      className={cn(
        'group rounded-full border border-gray-200 bg-white p-2 shadow transition-colors hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500',
        'disabled:cursor-not-allowed disabled:opacity-50',
      )}
      aria-label={`Add ${item.title} to cart`}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <span
          role="status"
          aria-label="Adding item to cart"
          className="block h-4 w-4 animate-spin rounded-full border-2 border-rose-500 border-t-transparent"
        />
      ) : (
        <FiShoppingCart aria-hidden="true" className="h-4 w-4" />
      )}
    </button>
  );
};

export default AddWishlistToCart;
