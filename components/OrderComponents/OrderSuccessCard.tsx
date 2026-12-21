'use client';

import { ArrowRight, CheckCircle, Clock, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { format, isValid } from 'date-fns';
import { useViewOrderDetails } from '@/src/hooks/useViewOrderDetails';
import LoadingOrderSuccess from '../utils-components/loading-components/LoadingOrderSuccess';
import ErrorOrderSuccess from '../utils-components/error-components/ErrorOrderSuccess';

const OrderSuccessCard = () => {
	const { error, isLoading, order } = useViewOrderDetails();

	if (isLoading) {
		return <LoadingOrderSuccess />;
	}

	if (error || !order) {
		return <ErrorOrderSuccess />;
	}

	const createdAt = new Date(order.createdAt);
	const formattedDate = isValid(createdAt)
		? format(createdAt, 'MMM d, yyyy · h:mm a')
		: 'Date unavailable';

	return (
		<section className='flex min-h-[65vh] items-center justify-center bg-stone-50 px-4 py-10 sm:px-6'>
			<div className='w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8'>
				<div className='flex flex-col items-center text-center'>
					<div className='flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700'>
						<CheckCircle className='h-9 w-9' aria-hidden='true' />
					</div>
					<p className='mt-5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700'>
						Order received
					</p>
					<h1 className='mt-2 text-3xl font-bold tracking-tight text-slate-950'>
						Thank you for your order
					</h1>
					<p className='mt-2 max-w-lg text-sm leading-6 text-slate-600'>
						Your order details are ready below. You can review its status from your account.
					</p>
				</div>

				<div className='mt-7 space-y-4 rounded-2xl border border-slate-200 bg-stone-50 p-4 sm:p-6'>
					<div className='flex flex-wrap items-center justify-between gap-2 text-sm'>
						<span className='text-slate-500'>Order number</span>
						<span className='font-semibold text-slate-900'>#{order._id.slice(-8).toUpperCase()}</span>
					</div>
					<div className='flex flex-wrap items-center justify-between gap-2 text-sm'>
						<span className='text-slate-500'>Date</span>
						<span className='inline-flex items-center gap-2 font-medium text-slate-800'>
							<Clock className='h-4 w-4 text-slate-500' aria-hidden='true' />
							{formattedDate}
						</span>
					</div>
					<div className='flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4'>
						<span className='text-sm text-slate-500'>Order total</span>
						<span className='text-lg font-bold text-slate-950'>
							${order.totalAmount.toLocaleString('en-IN', {
								minimumFractionDigits: 2,
								maximumFractionDigits: 2,
							})}
						</span>
					</div>

					{order.items.length > 0 && (
						<div className='border-t border-slate-200 pt-4'>
							<h2 className='mb-3 text-sm font-semibold text-slate-800'>Items ordered</h2>
							<div className='space-y-3'>
								{order.items.slice(0, 2).map((item) => (
									<div key={item._id} className='flex items-center gap-3'>
										<div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500'>
											<ShoppingBag className='h-4 w-4' aria-hidden='true' />
										</div>
										<div className='min-w-0 flex-1'>
											<p className='truncate text-sm font-medium text-slate-900'>{item.productId.title}</p>
											<p className='text-xs text-slate-500'>Quantity: {item.quantity}</p>
										</div>
										<p className='shrink-0 text-sm font-semibold text-slate-800'>
											${(item.price * item.quantity).toLocaleString('en-IN', {
												minimumFractionDigits: 2,
												maximumFractionDigits: 2,
											})}
										</p>
									</div>
								))}
								{order.items.length > 2 && (
									<p className='pt-1 text-center text-xs text-slate-500'>
										And {order.items.length - 2} more {order.items.length - 2 === 1 ? 'item' : 'items'}
									</p>
								)}
							</div>
						</div>
					)}
				</div>

				<div className='mt-6 grid gap-3 sm:grid-cols-2'>
					<Link
						href='/view-order-details'
						className='inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-custom-1'
					>
						View order details <ArrowRight className='h-4 w-4' aria-hidden='true' />
					</Link>
					<Link
						href='/'
						className='inline-flex h-12 items-center justify-center rounded-md border border-slate-200 px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50'
					>
						Continue shopping
					</Link>
				</div>

				<p className='mt-6 text-center text-sm text-slate-500'>
					Need help?{' '}
					<Link href='/contact' className='font-semibold text-primary hover:underline'>
						Contact us
					</Link>
				</p>
			</div>
		</section>
	);
};

export default OrderSuccessCard;
