'use client';
import React from 'react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';

// Define type for a discount
type Discount = {
	id: string;
	value: number;
	label: string;
};

const discounts: Discount[] = Array.from({ length: 7 }, (_, index) => {
	const percentage = (index + 1) * 10;
	return {
		id: `discount${index + 1}`,
		value: percentage,
		label: `${percentage}% Discount & up`,
	};
});

const ProductDiscount: React.FC = () => {
	const { filters, handleFilterChange } = useGlobalFurnitureContext();

	return (
		<section aria-labelledby='filter-discount'>
			<h3 id='filter-discount' className='mb-3 text-sm font-bold text-slate-900'>
				Discount Offer
			</h3>
			<RadioGroup
				className='space-y-2.5'
				value={String(filters.discount)} // Make sure the value is a string for RadioGroup
				onValueChange={(value) => handleFilterChange('discount', Number(value))} // Convert value back to number
			>
				{discounts.map((discount) => (
					<div key={discount.id} className='flex items-center gap-2.5'>
						<RadioGroupItem value={String(discount.value)} id={discount.id} />
						<Label htmlFor={discount.id} className='cursor-pointer text-sm font-medium text-slate-600'>
							{discount.label}
						</Label>
					</div>
				))}
			</RadioGroup>
		</section>
	);
};

export default ProductDiscount;
