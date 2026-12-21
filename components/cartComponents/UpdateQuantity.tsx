'use client';

import { useEffect, useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import type { CartItem } from '@/reducer/features/cart/cartApi';
import { useUpdateCartItemMutation } from '@/reducer/features/cart/cartApi';
import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';

const MAX_QUANTITY = 5;

const UpdateQuantity = ({ item }: { item: CartItem }) => {
	const [quantity, setQuantity] = useState(item.quantity);
	const [updateCartItem, { isLoading }] = useUpdateCartItemMutation();

	useEffect(() => {
		setQuantity(item.quantity);
	}, [item.quantity]);

	const updateQuantity = async () => {
		if (quantity === item.quantity || isLoading) return;
		try {
			await updateCartItem({ cartItemId: item.id, quantity }).unwrap();
			ToastSuccess('Cart quantity updated.');
		} catch (error) {
			console.error('Update cart quantity error:', error);
			ToastError('Could not update quantity. Please try again.');
			setQuantity(item.quantity);
		}
	};

	const handleChange = (value: string) => {
		const nextQuantity = Number(value);
		if (
			Number.isInteger(nextQuantity) &&
			nextQuantity >= 1 &&
			nextQuantity <= MAX_QUANTITY
		) {
			setQuantity(nextQuantity);
		}
	};

	const isDirty = quantity !== item.quantity;

	return (
		<div className='flex items-center gap-2'>
			<div
				className='flex h-10 items-center overflow-hidden rounded-md border border-slate-200'
				role='group'
				aria-label={`Quantity controls for ${item.title}`}
			>
				<button
					type='button'
					aria-label={`Decrease ${item.title} quantity`}
					onClick={() => setQuantity((current) => Math.max(1, current - 1))}
					disabled={quantity <= 1 || isLoading}
					className='flex h-full w-9 items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40'
				>
					<Minus className='h-4 w-4' aria-hidden='true' />
				</button>
				<input
					type='number'
					min={1}
					max={MAX_QUANTITY}
					value={quantity}
					onChange={(event) => handleChange(event.target.value)}
					aria-label={`${item.title} quantity`}
					disabled={isLoading}
					className='h-full w-12 border-x border-slate-200 text-center text-sm font-semibold text-slate-900 outline-none focus:bg-rose-50/50'
				/>
				<button
					type='button'
					aria-label={`Increase ${item.title} quantity`}
					onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}
					disabled={quantity >= MAX_QUANTITY || isLoading}
					className='flex h-full w-9 items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40'
				>
					<Plus className='h-4 w-4' aria-hidden='true' />
				</button>
			</div>

			{isDirty && (
				<button
					type='button'
					onClick={updateQuantity}
					disabled={isLoading}
					className='inline-flex h-10 items-center gap-1.5 rounded-md bg-slate-950 px-3 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60'
					aria-label={`Save quantity for ${item.title}`}
				>
					<Check className='h-3.5 w-3.5' aria-hidden='true' />
					{isLoading ? 'Saving…' : 'Save'}
				</button>
			)}
		</div>
	);
};

export default UpdateQuantity;
