'use client';
import React from 'react';
import ReusableCheckbox from '../reusableComponents/ReusableCheckbox';
import { brands } from '@/src/data/productFilterData';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';

const ProductBrand = () => {
	const { filters, handleFilterChange } = useGlobalFurnitureContext();

	// Type for the selectedBrands state

	// Handle checkbox change
	const handleCheckboxChange = (brand: string, checked: boolean) => {
		const updatedBrands = checked
			? [...(filters.brand || []), brand]
			: (filters.brand || []).filter((item) => item !== brand);

		handleFilterChange('brand', updatedBrands);
	};

	return (
		<section aria-labelledby='filter-brands'>
			<h3 id='filter-brands' className='mb-3 text-sm font-bold text-slate-900'>
				Product Brands
			</h3>
			<div className='max-h-44 space-y-2.5 overflow-y-auto pr-1'>
				{brands.map((brand) => (
					<ReusableCheckbox
						key={brand}
						id={brand}
						name={brand}
						checked={filters.brand?.includes(brand) || false}
						onCheckedChange={(checked) => handleCheckboxChange(brand, checked)}
					/>
				))}
			</div>
		</section>
	);
};

export default ProductBrand;
