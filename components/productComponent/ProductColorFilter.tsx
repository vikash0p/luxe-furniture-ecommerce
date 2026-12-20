'use client';

import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { color } from '@/src/data/productFilterData';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';

export default function ProductColorFilter() {
	const { filters, handleFilterChange } = useGlobalFurnitureContext();

	const handleColorChange = (color: string, checked: boolean) => {
		const updatedValue = checked
			? [...(filters.color || []), color]
			: (filters.color || []).filter((item) => item !== color);
		handleFilterChange('color', updatedValue);
	};

	return (
		<fieldset className='space-y-3'>
			<legend className='mb-3 text-sm font-bold text-slate-900'>
				Color
			</legend>
			<div className='flex flex-wrap gap-2.5'>
				{color.map((color) => (
					<div
						key={color}
						className='flex cursor-pointer flex-col items-center gap-1.5'
					>
						<Checkbox
							id={color}
							checked={filters.color?.includes(color) || false}
							onCheckedChange={(checked) => handleColorChange(color, !!checked)}
							className='size-7 rounded-full border-2 border-slate-300 shadow-sm data-[state=checked]:border-primary data-[state=checked]:ring-2 data-[state=checked]:ring-primary/20'
							style={{ backgroundColor: color }}
							aria-label={`Filter by ${color} color`}
						/>
						<Label
							htmlFor={color}
							className='sr-only text-xs font-medium text-slate-600'
						>
							{color}
						</Label>
					</div>
				))}
			</div>
		</fieldset>
	);
}
