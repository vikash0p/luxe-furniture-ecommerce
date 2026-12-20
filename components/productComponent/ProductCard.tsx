'use client';

import React from 'react';
import Image from 'next/image';
import { Link } from 'next-view-transitions';
import { Star } from 'lucide-react';
import { Product } from '@/src/types/productInterface';
import BaseLinkButton from '../utils-components/button-components/BaseLinkButton';

type Props = {
	product: Product;
};

const formatPrice = new Intl.NumberFormat('en-US', {
	style: 'currency',
	currency: 'USD',
	maximumFractionDigits: 2,
});

const ProductCard = React.memo(function ProductCard({ product }: Props) {
	const hasDiscount = product.discount > 0;
	const savedAmount = product.originalPrice - product.finalPrice;
	const colors = product.color ?? [];

	return (
		<article className='group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_24px_rgba(15,23,42,.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,.1)]'>
			<Link
				href={`/products/${product._id}`}
				className='relative block aspect-[4/3] overflow-hidden bg-stone-100'
				aria-label={`View ${product.title}`}
			>
				<Image
					src={product.image}
					alt={product.title}
					fill
					sizes='(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw'
					className='object-cover transition-transform duration-500 group-hover:scale-[1.04]'
				/>
				{hasDiscount && (
					<span className='absolute left-3 top-3 rounded-md bg-emerald-700 px-2.5 py-1 text-xs font-bold text-white shadow-sm'>
						{product.discount}% off
					</span>
				)}
			</Link>

			<div className='flex flex-1 flex-col p-4 sm:p-5'>
				<div className='flex items-start justify-between gap-3'>
					<h2 className='line-clamp-2 min-h-12 text-base font-semibold leading-6 text-slate-900'>
						<Link href={`/products/${product._id}`} className='transition-colors hover:text-primary'>
							{product.title}
						</Link>
					</h2>
					{product.rating > 0 && (
						<span className='inline-flex shrink-0 items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700' aria-label={`Rated ${product.rating} out of 5`}>
							<Star className='h-3.5 w-3.5 fill-current' aria-hidden='true' />
							{product.rating}
						</span>
					)}
				</div>

				{colors.length > 0 && (
					<div className='mt-3 flex items-center gap-2' aria-label={`${colors.length} color options`}>
						<span className='text-xs font-medium text-slate-500'>Colors</span>
						<div className='flex items-center gap-1.5'>
							{colors.slice(0, 5).map((color, index) => (
								<span
									key={`${color}-${index}`}
									title={color}
									className='h-4 w-4 rounded-full border border-slate-300'
									style={{ backgroundColor: color }}
								/>
							))}
							{colors.length > 5 && (
								<span className='text-xs text-slate-500'>+{colors.length - 5}</span>
							)}
						</div>
					</div>
				)}

				<p className='mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500'>
					{product.about}
				</p>

				<div className='mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1'>
					<p className='text-lg font-bold tracking-tight text-slate-950'>
						{formatPrice.format(product.finalPrice)}
					</p>
					{hasDiscount && (
						<>
							<p className='text-sm text-slate-400 line-through'>
								{formatPrice.format(product.originalPrice)}
							</p>
							<p className='text-xs font-semibold text-emerald-700'>
								Save {formatPrice.format(savedAmount)}
							</p>
						</>
					)}
				</div>

				<div className='mt-auto pt-4'>
					<BaseLinkButton
						href={`/products/${product._id}`}
						className='w-full'
						variant='default'
						buttonLinkChildren='View details'
						ariaLabel={`View details for ${product.title}`}
						size='default'
					/>
				</div>
			</div>
		</article>
	);
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
