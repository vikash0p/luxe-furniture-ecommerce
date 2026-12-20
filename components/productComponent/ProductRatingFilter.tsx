'use client';

import React from 'react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { useGlobalFurnitureContext } from '@/src/context/FurnitureContext';
import { ratings } from '@/src/data/productFilterData';

export default function ProductFilterRating() {
	const { filters, handleFilterChange } = useGlobalFurnitureContext();

	const handleRatingChange = (rating: number) => {
		handleFilterChange('minRating', rating);
	};

	return (
		<section aria-labelledby='filter-rating'>
			<h3 id='filter-rating' className='mb-3 text-sm font-bold text-slate-900'>Customer rating</h3>
			<RadioGroup
				className='space-y-2.5'
				value={filters.minRating ? String(filters.minRating) : ''}
				onValueChange={(value) => handleRatingChange(Number(value))}
				aria-label='Minimum customer rating'
			>
				{ratings.map((rating) => (
					<div className='flex items-center gap-2.5' key={rating}>
						<RadioGroupItem value={String(rating)} id={`rating-${rating}`} />
						<Label htmlFor={`rating-${rating}`} className='cursor-pointer'>
							<span className='inline-flex items-center gap-0.5 text-amber-500' aria-hidden='true'>
								{Array.from({ length: Math.floor(rating) }, (_, index) => (
									<FaStar key={index} />
								))}
								{rating % 1 !== 0 && <FaStarHalfAlt />}
								<span className='ml-1 text-sm font-medium text-slate-600'>& up</span>
							</span>
						</Label>
					</div>
				))}
			</RadioGroup>
		</section>
	);
}
