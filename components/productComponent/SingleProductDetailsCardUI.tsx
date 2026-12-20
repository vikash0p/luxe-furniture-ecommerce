'use client';
import React from 'react';
import { Product, Review } from '@/src/types/productInterface';
import ProductRating from './ProductRating';

interface ProductDetailsProps {
	product: Product;
	review: Review[];
}

export default function SingleProductDetailsCardUI({
	product,
	review,
}: ProductDetailsProps) {
	const discountAmount = product.originalPrice - product.finalPrice;
	const hasDiscount = product.discount > 0;

	return (
		<div className='space-y-6'>
			{/* Header Section */}
			<header className='space-y-3'>
				<div className='flex flex-wrap items-center gap-2'>
					<span className='inline-flex items-center rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700'>
						{product.category}
					</span>

					{hasDiscount && (
						<span className='inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800'>
							Save {product.discount}%
						</span>
					)}
				</div>

				<h1 className='text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl'>
					{product.title}
				</h1>

				<div className='flex flex-wrap items-center gap-3 text-sm text-slate-600'>
					<ProductRating review={review} />
					<span>
						<span className='mr-1 text-slate-400'>Origin</span><span className='font-medium text-slate-700'>{product.origin}</span>
					</span>
					<span className='h-1 w-1 rounded-full bg-slate-300' aria-hidden='true' />
					<span className={product.stock > 0 ? 'font-medium text-emerald-700' : 'font-medium text-rose-700'}>
						{product.stock > 0 ? 'In stock' : 'Currently unavailable'}
					</span>
				</div>
			</header>

			{/* Specifications Section */}
			<section className='grid grid-cols-1 gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 sm:grid-cols-2'>
				<div className='space-y-1'>
					<h3 className='text-xs font-semibold uppercase tracking-wider text-slate-500'>
						Material
					</h3>
					<p className='font-medium capitalize text-slate-800'>
						{product.material}
					</p>
				</div>
				<div className='space-y-1'>
					<h3 className='text-xs font-semibold uppercase tracking-wider text-slate-500'>
						Dimensions
					</h3>
					<p className='font-medium text-slate-800'>
						{product.dimension?.length || '—'} × {product.dimension?.width || '—'} ×{' '}
						{product.dimension?.height || '—'}
					</p>
				</div>
			</section>

			{/* Pricing Section */}
			<section className='space-y-2'>
				<div className='flex items-baseline gap-3'>
					<span className='text-3xl font-bold tracking-tight text-slate-950'>
						${product.finalPrice.toFixed(2)}
					</span>
					{hasDiscount && (
						<span className='text-lg text-slate-400 line-through'>
							${product.originalPrice.toFixed(2)}
						</span>
					)}
				</div>

				{hasDiscount && (
					<div className='flex items-center gap-2'>
						<span className='inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-sm font-semibold text-emerald-800'>
							Save ${discountAmount.toFixed(2)}
						</span>
						<span className='text-sm text-gray-500'>
							{product.discount}% off
						</span>
					</div>
				)}
			</section>
		</div>
	);
}
