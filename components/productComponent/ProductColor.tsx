'use client';
import { addColor } from '@/reducer/features/cart/cartSlice';
import { useAppDispatch, useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import React, { useEffect } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const ProductColor = ({ color }: { color: string[] }) => {
	const dispatch = useAppDispatch();
	const { colors } = useAppSelector((state: RootState) => state.cart);

	useEffect(() => {
		if (color?.length > 0 && !color.includes(colors)) {
			dispatch(addColor(color[0]));
		}
	}, [color, colors, dispatch]);

	return (
		<fieldset className='space-y-2'>
			<legend className='text-sm font-semibold text-slate-800'>Choose a color</legend>
			<RadioGroup
				value={colors}
				onValueChange={(value) => dispatch(addColor(value))}
				className='flex flex-wrap gap-2'
				aria-label='Choose product color'
			>
				{color?.map((item, index) => (
					<div key={`${item}-${index}`}>
						<RadioGroupItem
							id={`product-color-${index}`}
							value={item}
							aria-label={`Select ${item} color`}
							title={item}
							className='h-8 w-8 rounded-full border-2 border-white shadow-sm ring-1 ring-slate-300 transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary data-[state=checked]:ring-2 data-[state=checked]:ring-primary'
							style={{ backgroundColor: item }}
						/>
						<Label htmlFor={`product-color-${index}`} className='sr-only'>{item}</Label>
					</div>
				))}
			</RadioGroup>
		</fieldset>
	);
};

export default ProductColor;
