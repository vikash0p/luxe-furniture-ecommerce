'use client';
import React from 'react';
import { categories } from '@/src/data/productFilterData';
import ReusableCheckbox from '../reusableComponents/ReusableCheckbox';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';

const ProductCategoryFilter: React.FC = () => {
	const { filters, handleFilterChange } = useGlobalFurnitureContext();

	// Handle checkbox state changes for category array
	const handleCheckboxChange = (category: string, checked: boolean) => {
		const updatedCategories = checked
			? [...(filters.category || []), category]
			: (filters.category || []).filter((item) => item !== category);

		handleFilterChange('category', updatedCategories); // Update global state
	};

	return (
		<section aria-labelledby='filter-categories'>
			<h3 id='filter-categories' className='mb-3 text-sm font-bold text-slate-900'>
				Categories
			</h3>
			<div className='space-y-2.5'>
				{categories.map((category) => (
					<ReusableCheckbox
						key={category}
						id={category}
						name={category}
						checked={filters?.category?.includes(category) || false}
						onCheckedChange={(checked) =>
							handleCheckboxChange(category, checked)
						}
					/>
				))}
			</div>
		</section>
	);
};

export default ProductCategoryFilter;
