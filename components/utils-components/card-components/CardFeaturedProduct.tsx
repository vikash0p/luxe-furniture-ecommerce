import { Eye, Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';
import { Product } from '@/src/types/productInterface';

const CardFeaturedProduct = ({ product }: { product: Product }) => {
	return (
		<article className='group relative w-full max-w-xs h-[360px] sm:h-[390px] bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-[0_10px_35px_rgba(15,23,42,.06)] hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,.12)] transition-all duration-300'>
			{/* Product Image */}
			<Link href={`/products/${product._id}`} aria-label={`View ${product.title}`} className='relative block w-full h-[72%] overflow-hidden bg-slate-50'>
				<Image
					src={product.image}
					alt={product.title}
					fill
					className='object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]'
					sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw'
				/>
			</Link>

			{/* Product Info */}
			<div className='p-4'>
				<h3 className='truncate text-base font-bold text-slate-950'>
					<Link href={`/products/${product._id}`} className='hover:text-primary'>{product.title}</Link>
				</h3>
				<div className='mt-2 flex items-center justify-between'>
					<p className='text-lg font-bold text-primary'>${product.finalPrice}</p>
					<span className='text-xs font-semibold uppercase tracking-wider text-slate-400'>Premium</span>
				</div>
			</div>

			{/* Floating Action Buttons */}
			<div className='absolute top-3 right-3 flex flex-col gap-2 opacity-100 translate-x-0 md:opacity-0 md:translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0 transition-all duration-300'>
				<button
					type='button'
					aria-label='Add to Cart'
					className='p-2.5 bg-white/95 backdrop-blur rounded-full shadow-lg hover:bg-primary hover:text-white transition duration-200'
				>
					<ShoppingCart className='w-4 h-4 sm:w-5 sm:h-5' />
				</button>
				<button
					type='button'
					aria-label='Add to Wishlist'
					className='p-2.5 bg-white/95 backdrop-blur rounded-full shadow-lg hover:bg-primary hover:text-white transition duration-200'
				>
					<Heart className='w-4 h-4 sm:w-5 sm:h-5' />
				</button>
				<Link
					href={`/products/${product._id}`}
					aria-label='View Product'
					className='group'
				>
					<span className='flex items-center justify-center w-10 h-10 bg-white/95 backdrop-blur rounded-full shadow-lg group-hover:bg-primary group-hover:text-white transition duration-200'>
						<Eye className='w-4 h-4 sm:w-5 sm:h-5' />
					</span>
				</Link>
			</div>
		</article>
	);
};

export default CardFeaturedProduct;
