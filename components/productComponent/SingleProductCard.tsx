import React from 'react';
import { Product, Review } from '@/src/types/productInterface';
import ProductColor from './ProductColor';
import ProductShare from './ProductShare';
import AddToWishlist from '../WishlistComponents/AddToWishlist';
import ProductQuantity from './ProductQuantity';
import SingleProductImageCardUI from './SingleProductImageCardUI';
import SingleProductDetailsCardUI from './SingleProductDetailsCardUI';
import AddToCart from '../cartComponents/AddToCart';
import { Truck, ShieldCheck, RotateCcw } from 'lucide-react';

export interface SingleProductCardProps {
	product: Product | undefined;
	review: Review[] | undefined;
}
const SingleProductCard: React.FC<SingleProductCardProps> = ({
	product,
	review,
}) => {
	// Error State
	if (!product) {
		return (
			<div className='flex min-h-[50vh] items-center justify-center px-4'>
				<div className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm'>
					<h3 className='mb-2 text-xl font-bold text-slate-900'>
						Product Not Found
					</h3>
					<p className='text-sm leading-6 text-slate-500'>
						The product you&apos;re looking for is not available.
					</p>
				</div>
			</div>
		);
	}

	const maxQuantity =
		typeof product.stock === 'number'
			? Math.min(5, Math.max(0, product.stock))
			: 5;

	return (
		<div className='mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8'>
			<div
				className='grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,.07)] lg:grid-cols-[1.05fr_.95fr]'
			>
				{/* Image Section */}
				<SingleProductImageCardUI product={product} />
				{/* Details Section */}
				<div className='flex flex-col p-5 sm:p-8 lg:p-10'>
					<SingleProductDetailsCardUI product={product} review={review || []} />

					{/* color and quantity */}
					<section className='mt-7 space-y-5 border-t border-slate-100 pt-6'>
						<ProductColor color={product.color ?? []} />
						<ProductQuantity maxQuantity={maxQuantity} />
					</section>

					<section className='mt-5 flex flex-col gap-3 sm:flex-row'>
						<AddToCart
							productId={product._id}
							maxQuantity={maxQuantity}
						/>
						<AddToWishlist productId={product._id} />
					</section>

					<ul className='mt-7 grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 text-xs font-medium text-slate-600 sm:grid-cols-3'>
						<li className='flex items-center gap-2'><Truck className='h-4 w-4 text-primary' aria-hidden='true' /> Delivery available</li>
						<li className='flex items-center gap-2'><ShieldCheck className='h-4 w-4 text-primary' aria-hidden='true' /> Secure checkout</li>
						<li className='flex items-center gap-2'><RotateCcw className='h-4 w-4 text-primary' aria-hidden='true' /> Easy returns</li>
					</ul>

					<div className='mt-6 border-t border-slate-100 pt-5'>
						<h3 className='mb-3 text-xs font-bold uppercase tracking-wider text-slate-500'>
							Share this piece
						</h3>
						<ProductShare />
					</div>
				</div>
			</div>
		</div>
	);
};

export default SingleProductCard;
