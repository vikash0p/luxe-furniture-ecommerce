'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AlertCircle, ShoppingBag } from 'lucide-react';
import { useGetCartQuery } from '@/reducer/features/cart/cartApi';
import { useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';

const CheckoutDetails = () => {
	const user = useAppSelector((state: RootState) => state.auth.user);
	const {
		data: cartData,
		isLoading,
		isError,
		refetch,
	} = useGetCartQuery(user?._id ?? '', { skip: !user?._id });

	if (!user?._id) {
		return (
			<div className='rounded-xl border border-dashed border-slate-300 bg-stone-50 p-5'>
				<p className='text-sm text-slate-600'>Sign in to review your saved cart.</p>
				<Link href='/login' className='mt-3 inline-flex text-sm font-semibold text-primary hover:underline'>Sign in</Link>
			</div>
		);
	}

	if (isLoading) {
		return (
			<div className='space-y-3' role='status' aria-label='Loading order items'>
				{[0, 1].map((item) => (
					<div key={item} className='flex animate-pulse items-center gap-4 rounded-xl border border-slate-200 bg-stone-50 p-4'>
						<div className='h-16 w-16 shrink-0 rounded-lg bg-slate-200' />
						<div className='flex-1 space-y-2'>
							<div className='h-4 w-2/3 rounded bg-slate-200' />
							<div className='h-3 w-1/3 rounded bg-slate-200' />
						</div>
						<div className='h-4 w-14 rounded bg-slate-200' />
					</div>
				))}
			</div>
		);
	}

	if (isError) {
		return (
			<div className='flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4'>
				<p className='flex items-center gap-2 text-sm text-rose-800'>
					<AlertCircle className='h-4 w-4' aria-hidden='true' /> We couldn’t load your cart items.
				</p>
				<button type='button' onClick={() => refetch()} className='rounded-md px-3 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-100'>Try again</button>
			</div>
		);
	}

	if (!cartData?.items.length) {
		return (
			<div className='rounded-xl border border-dashed border-slate-300 bg-stone-50 p-5'>
				<p className='text-sm text-slate-600'>There are no items in your cart.</p>
				<Link href='/cart' className='mt-3 inline-flex text-sm font-semibold text-primary hover:underline'>Return to cart</Link>
			</div>
		);
	}

	return (
		<div className='space-y-3' aria-label='Items in your order'>
			{cartData.items.map((item) => (
				<article key={item.id} className='flex items-center gap-4 rounded-xl border border-slate-200 bg-stone-50 p-3 sm:p-4'>
					<div className='relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-stone-200'>
						<Image
							src={item.image}
							alt={item.title}
							fill
							sizes='64px'
							className='object-cover'
						/>
					</div>
					<div className='min-w-0 flex-1'>
						<h3 className='line-clamp-2 text-sm font-semibold leading-5 text-slate-950'>{item.title}</h3>
						<div className='mt-1 flex items-center gap-2 text-xs text-slate-500'>
							<span>{item.quantity} × ${item.price.toFixed(2)}</span>
							<span className='h-3 w-3 rounded-full border border-slate-300' style={{ backgroundColor: item.color }} aria-hidden='true' />
							<span className='inline-flex items-center gap-1'><ShoppingBag className='h-3 w-3' aria-hidden='true' />{item.color}</span>
						</div>
					</div>
					<p className='shrink-0 text-sm font-bold text-slate-950'>${(item.price * item.quantity).toFixed(2)}</p>
				</article>
			))}
		</div>
	);
};

export default CheckoutDetails;
