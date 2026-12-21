import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { CartResponse } from '@/reducer/features/cart/cartApi';

const OrderSummary = ({ cartData }: { cartData: CartResponse }) => (
	<aside className='lg:sticky lg:top-24' aria-label='Order summary'>
		<div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6'>
			<h2 className='text-lg font-bold text-slate-950'>Order summary</h2>
			<div className='mt-5 space-y-3 text-sm'>
				<div className='flex justify-between gap-4 text-slate-600'>
					<span>Subtotal</span>
					<span className='font-medium text-slate-900'>${cartData.totalOriginalPrice.toFixed(2)}</span>
				</div>
				<div className='flex justify-between gap-4 text-slate-600'>
					<span>Savings</span>
					<span className='font-medium text-emerald-700'>−${cartData.discountPrice.toFixed(2)}</span>
				</div>
				<div className='flex justify-between gap-4 text-slate-600'>
					<span>Shipping</span>
					<span className='font-medium text-slate-900'>Calculated at checkout</span>
				</div>
				<div className='flex justify-between gap-4 text-slate-600'>
					<span>Items</span>
					<span className='font-medium text-slate-900'>{cartData.totalQuantity}</span>
				</div>
				<div className='flex justify-between gap-4 border-t border-slate-100 pt-4 text-base font-bold text-slate-950'>
					<span>Estimated total</span>
					<span>${cartData.totalAmount.toFixed(2)}</span>
				</div>
			</div>

			<Link
				href='/address'
				className='mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-custom-1'
			>
				Continue to delivery <ArrowRight className='h-4 w-4' aria-hidden='true' />
			</Link>
			<p className='mt-4 flex items-center justify-center gap-2 text-xs text-slate-500'>
				<ShieldCheck className='h-4 w-4 text-emerald-700' aria-hidden='true' />
				Your order details are reviewed before payment.
			</p>
		</div>
	</aside>
);

export default OrderSummary;
