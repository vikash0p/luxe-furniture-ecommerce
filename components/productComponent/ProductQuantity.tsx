'use client';
import { useAppDispatch, useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import React from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { removeFromCart, addToCart } from '@/reducer/features/cart/cartSlice';

const ProductQuantity = ({ maxQuantity = 5 }: { maxQuantity?: number }) => {
	const dispatch = useAppDispatch();
	const { quantity } = useAppSelector((state: RootState) => state.cart);

	const removeFromCartHandler = () => {
		dispatch(removeFromCart(1));
	};

	const addFromCartHandler = () => {
		dispatch(addToCart(1));
	};
	return (
		<div className='flex items-center justify-between gap-4'>
			<span className='text-sm font-semibold text-slate-800'>Quantity</span>
			<div className='flex items-center overflow-hidden rounded-md border border-slate-200 bg-white'>
				<button
					type='button'
					className='px-3 py-2 text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40'
					aria-label='Decrease quantity'
					onClick={removeFromCartHandler}
					disabled={quantity <= 1}
				>
					<FiMinus className='w-4 h-4' />
				</button>
				<span className='min-w-12 border-x border-slate-200 px-3 py-2 text-center text-sm font-semibold text-slate-900' aria-live='polite'>
					{quantity}
				</span>
				<button
					type='button'
					className='px-3 py-2 text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40'
					aria-label='Increase quantity'
					onClick={addFromCartHandler}
					disabled={quantity >= maxQuantity}
				>
					<FiPlus className='w-4 h-4' />
				</button>
			</div>
		</div>
	);
};
export default ProductQuantity;
