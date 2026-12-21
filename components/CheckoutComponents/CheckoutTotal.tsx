'use client';

import { useGetCartQuery } from '@/reducer/features/cart/cartApi';
import { useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';

const CheckoutTotal = () => {
	const user = useAppSelector((state: RootState) => state.auth.user);
	const { data: cartData, isLoading, isError } = useGetCartQuery(user?._id ?? '', {
		skip: !user?._id,
	});

	if (!user?._id) return null;
	if (isLoading) {
		return (
			<aside className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6' role='status' aria-label='Loading order total'>
				<div className='animate-pulse space-y-4'>
					<div className='h-5 w-32 rounded bg-slate-100' />
					{[0, 1, 2].map((item) => (
						<div key={item} className='flex justify-between gap-6'>
							<div className='h-4 w-24 rounded bg-slate-100' />
							<div className='h-4 w-16 rounded bg-slate-100' />
						</div>
					))}
				</div>
			</aside>
		);
	}
	if (isError) {
		return (
			<aside className='rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800' aria-label='Order total'>
				Order totals are unavailable right now. Please try again.
			</aside>
		);
	}

	return (
		<aside className='lg:sticky lg:top-24' aria-label='Order total'>
			<div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6'>
				<h2 className='text-lg font-bold text-slate-950'>Order total</h2>
				<div className='mt-5 space-y-3 text-sm'>
					<div className='flex justify-between gap-4 text-slate-600'>
						<span>Subtotal</span>
						<span className='font-medium text-slate-900'>${cartData?.totalOriginalPrice?.toFixed(2) ?? '0.00'}</span>
					</div>
					<div className='flex justify-between gap-4 text-slate-600'>
						<span>Discount</span>
						<span className='font-medium text-emerald-700'>−${cartData?.discountPrice?.toFixed(2) ?? '0.00'}</span>
					</div>
					<div className='flex justify-between gap-4 text-slate-600'>
						<span>Items</span>
						<span className='font-medium text-slate-900'>{cartData?.totalQuantity ?? 0}</span>
					</div>
					<p className='border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500'>
						Shipping and applicable charges are confirmed before order placement.
					</p>
					<div className='flex justify-between gap-4 border-t border-slate-100 pt-4 text-base font-bold text-slate-950'>
						<span>Estimated total</span>
						<span>${cartData?.totalAmount?.toFixed(2) ?? '0.00'}</span>
					</div>
				</div>
			</div>
		</aside>
	);
};

export default CheckoutTotal;
