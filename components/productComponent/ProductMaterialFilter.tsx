'use client';
import React from 'react';
import { materials } from '@/src/data/productFilterData';
import ReusableCheckbox from '../reusableComponents/ReusableCheckbox';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';

const ProductMaterialFilter: React.FC = () => {
	const { filters, handleFilterChange } = useGlobalFurnitureContext();

	// Handle checkbox state changes for material array
	const handleCheckboxChange = (material: string, checked: boolean) => {
		const updatedCategories = checked
			? [...(filters.material || []), material]
			: (filters.material || []).filter((item) => item !== material);

		handleFilterChange('material', updatedCategories); // Update global state
	};

	return (
			<section aria-labelledby='filter-materials'>
				<h3 id='filter-materials' className='mb-3 text-sm font-bold text-slate-900'>
				Material
				</h3>
				<div className='space-y-2.5'>
				{materials.map((material) => (
					<ReusableCheckbox
						key={material}
						id={material}
						name={material}
						checked={filters?.material?.includes(material) || false}
						onCheckedChange={(checked) =>
							handleCheckboxChange(material, checked)
						}
					/>
				))}
			</div>
		</section>
	);
};

export default ProductMaterialFilter;
