'use client';
import React from 'react';
import { Button } from '../ui/button';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';
import { ToastSuccess } from '@/src/utils/ReactToastify';
const ProductResetFilters = () => {
	const { resetFilters } = useGlobalFurnitureContext();
	const resetFiltersHandler = () => {
		resetFilters();
		window.scrollTo({ top: 0, behavior: 'smooth' });
		ToastSuccess('Filters Reset Successfully');
	};
	return (
		<Button
			variant='outline'
			onClick={resetFiltersHandler}
			className='w-full border-slate-300 font-semibold text-slate-700 hover:border-primary hover:bg-primary/5 hover:text-primary'
		>
			Reset all filters
		</Button>
	);
};

export default ProductResetFilters;
