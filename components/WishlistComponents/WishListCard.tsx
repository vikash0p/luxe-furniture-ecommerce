'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import RemoveFromWishlist from './RemoveFromWishlist';
import AddWishlistToCart from './AddWishlistToCart';

export interface WishListCardProps {
  item: {
    id: string;
    productId: string;
    title: string;
    image: string;
    price: number;
    color: string;
    addedAt: string;
  };
}

const WishListCard: React.FC<WishListCardProps> = ({ item }) => {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Product Image */}
      <div className="relative aspect-square w-full">
        <Link href={`/products/${item.productId}`}>
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>

        {/* Actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <RemoveFromWishlist wishlistId={item.id} />
          <AddWishlistToCart item={item} />
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <Link href={`/products/${item.productId}`}>
          <h3 className="mb-1 line-clamp-2 font-medium text-gray-900 hover:text-rose-700">
            {item.title}
          </h3>
        </Link>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">${item.price.toFixed(2)}</span>

          <div className="flex items-center gap-1">
            <span
              className="h-5 w-5 rounded-full border border-gray-400"
              style={{ backgroundColor: item.color }}
              aria-label={`Color: ${item.color}`}
              role="img"
            />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
          <span>Added {new Date(item.addedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </article>
  );
};

export default WishListCard;
