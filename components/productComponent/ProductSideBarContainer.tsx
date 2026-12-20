'use client';

import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import ProductBrand from '@/components/productComponent/ProductBrandFilter';
import ProductCategoryFilter from '@/components/productComponent/ProductCategoryFilter';
import ProductColorFilter from '@/components/productComponent/ProductColorFilter';
import ProductDiscount from '@/components/productComponent/ProductDiscountFilter';
import ProductMaterialFilter from '@/components/productComponent/ProductMaterialFilter';
import ProductPriceFilter from '@/components/productComponent/ProductPriceFilter';
import ProductFilterRating from '@/components/productComponent/ProductRatingFilter';
import ProductResetFilters from '@/components/productComponent/ProductResetFilters';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';

const ProductSideBarContainer = () => {
	const { filters } = useGlobalFurnitureContext();
	const activeFilterCount = [
		...(filters.category ?? []),
		...(filters.brand ?? []),
		...(filters.material ?? []),
		...(filters.color ?? []),
		filters.discount,
		filters.minRating,
		filters.minPrice,
		filters.maxPrice,
	].filter((value) => value !== undefined && value !== null && value !== 0).length;

	return (
		<aside className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-28'>
			<div className='flex items-center justify-between border-b border-slate-100 px-5 py-4'>
				<div className='flex items-center gap-2.5'>
					<span className='flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary'>
						<SlidersHorizontal aria-hidden='true' className='h-4 w-4' />
					</span>
					<div>
						<h2 className='text-base font-bold tracking-tight text-slate-900'>Filters</h2>
						<p className='text-xs text-slate-500'>Refine your selection</p>
					</div>
				</div>
				{activeFilterCount > 0 && (
					<span className='rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary' aria-label={`${activeFilterCount} active filters`}>
						{activeFilterCount} active
					</span>
				)}
			</div>

			<div className='space-y-6 p-5'>
				<ProductCategoryFilter />
				<ProductBrand />
				<ProductMaterialFilter />
				<ProductDiscount />
				<ProductFilterRating />
				<ProductPriceFilter />
				<ProductColorFilter />
				<ProductResetFilters />
			</div>
		</aside>
	);
};

export default ProductSideBarContainer;
