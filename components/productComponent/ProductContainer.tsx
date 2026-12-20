'use client';

import React from 'react';
import { AlertCircle, LoaderCircle, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from './ProductCard';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';
import ProductLoading from '../utils-components/loading-components/ProductLoading';
import ProductPagination from './ProductPagination';

const ProductContainer = () => {
	const {
		data,
		isError,
		isFetching,
		filters,
		resetFilters,
		retryProducts,
	} = useGlobalFurnitureContext();

	if (isError && !data) {
		return (
			<section className='mx-auto flex min-h-80 max-w-2xl flex-col items-center justify-center px-6 py-16 text-center' role='alert'>
				<span className='flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600'>
					<AlertCircle className='h-7 w-7' aria-hidden='true' />
				</span>
				<h2 className='mt-5 text-xl font-bold text-slate-900'>We couldn’t load the products</h2>
				<p className='mt-2 max-w-md text-sm leading-6 text-slate-500'>
					There was a problem loading the catalog. Please try again.
				</p>
				<Button onClick={retryProducts} className='mt-5'>Try again</Button>
			</section>
		);
	}

	const products = data?.products ?? [];
	const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
		if (key === 'page' || key === 'limit') return false;
		return Array.isArray(value)
			? value.length > 0
			: value !== undefined && value !== 0 && value !== '';
	});

	if (!isFetching && products.length === 0) {
		return (
			<section className='mx-auto flex min-h-80 max-w-2xl flex-col items-center justify-center px-6 py-16 text-center'>
				<span className='flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500'>
					<SearchX className='h-7 w-7' aria-hidden='true' />
				</span>
				<h2 className='mt-5 text-xl font-bold text-slate-900'>No furniture found</h2>
				<p className='mt-2 max-w-md text-sm leading-6 text-slate-500'>
					{hasActiveFilters
						? 'Try adjusting your filters to find more pieces.'
						: 'There are no products to display right now.'}
				</p>
				{hasActiveFilters && (
					<Button variant='outline' onClick={resetFilters} className='mt-5'>
						Clear filters
					</Button>
				)}
			</section>
		);
	}

	return (
		<section className='mx-auto max-w-7xl px-3 py-4 sm:px-4 md:p-5' aria-busy={isFetching}>
			{isFetching && !data ? (
				<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3' role='status' aria-label='Loading products'>
					<ProductLoading />
				</div>
			) : (
				<>
					{isError && data && (
						<p className='mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800' role='status'>
							We couldn’t refresh these results. Showing the last loaded products.
						</p>
					)}
					<div className='relative'>
						{isFetching && (
							<div className='pointer-events-none absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-600 shadow-md' role='status'>
								<LoaderCircle className='h-3.5 w-3.5 animate-spin text-primary' aria-hidden='true' />
								Updating results
							</div>
						)}
						<div className='grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 xl:grid-cols-3'>
							{products.map((product) => (
								<ProductCard key={product._id} product={product} />
							))}
						</div>
					</div>
					<div className='pt-8'>
						<ProductPagination />
					</div>
				</>
			)}
		</section>
	);
};

export default ProductContainer;
