'use client';

import { useEffect, useState } from 'react';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';

const ProductPriceFilter = () => {
	const { filters, handleFilterChange } = useGlobalFurnitureContext();
	const [minPrice, setMinPrice] = useState(filters.minPrice?.toString() ?? '');
	const [maxPrice, setMaxPrice] = useState(filters.maxPrice?.toString() ?? '');

	useEffect(() => {
		setMinPrice(filters.minPrice?.toString() ?? '');
		setMaxPrice(filters.maxPrice?.toString() ?? '');
	}, [filters.minPrice, filters.maxPrice]);

	useEffect(() => {
		const currentMin = filters.minPrice?.toString() ?? '';
		const currentMax = filters.maxPrice?.toString() ?? '';
		const hasMinChanged = minPrice !== currentMin;
		const hasMaxChanged = maxPrice !== currentMax;
		if (!hasMinChanged && !hasMaxChanged) return;

		const timeout = window.setTimeout(() => {
			if (hasMinChanged) {
				handleFilterChange('minPrice', Number(minPrice) || 0);
			}
			if (hasMaxChanged) {
				handleFilterChange('maxPrice', Number(maxPrice) || 0);
			}
		}, 350);

		return () => window.clearTimeout(timeout);
	}, [filters.minPrice, filters.maxPrice, handleFilterChange, minPrice, maxPrice]);

	return (
		<section aria-labelledby='filter-price'>
			<h3 id='filter-price' className='mb-3 text-sm font-bold text-slate-900'>
				Price range
			</h3>
			<div className='grid grid-cols-2 gap-3'>
				<div>
					<label htmlFor='minPrice' className='mb-1.5 block text-xs font-medium text-slate-500'>
						Minimum
					</label>
					<div className='flex h-10 items-center rounded-md border border-slate-200 bg-white px-3 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10'>
						<span className='mr-1 text-sm text-slate-400'>$</span>
						<input
							type='number'
							inputMode='numeric'
							min='0'
							name='minPrice'
							id='minPrice'
							aria-label='Minimum price'
							className='w-full min-w-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400'
							placeholder='0'
							value={minPrice}
							onChange={(event) => setMinPrice(event.target.value)}
						/>
					</div>
				</div>
				<div>
					<label htmlFor='maxPrice' className='mb-1.5 block text-xs font-medium text-slate-500'>
						Maximum
					</label>
					<div className='flex h-10 items-center rounded-md border border-slate-200 bg-white px-3 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10'>
						<span className='mr-1 text-sm text-slate-400'>$</span>
						<input
							type='number'
							inputMode='numeric'
							min='0'
							name='maxPrice'
							id='maxPrice'
							aria-label='Maximum price'
							className='w-full min-w-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400'
							placeholder='Any'
							value={maxPrice}
							onChange={(event) => setMaxPrice(event.target.value)}
						/>
					</div>
				</div>
			</div>
			<p className='mt-2 text-xs text-slate-400'>Prices update as you type</p>
		</section>
	);
};

export default ProductPriceFilter;
