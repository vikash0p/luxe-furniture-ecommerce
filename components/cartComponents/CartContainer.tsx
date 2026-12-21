'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AlertCircle, ShoppingBag } from 'lucide-react';
import { useGetCartQuery } from '@/reducer/features/cart/cartApi';
import { useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';
import EmptyCartItem from './EmptyCartItem';
import OrderSummary from './OrderSummary';
import UpdateQuantity from './UpdateQuantity';
import DeleteCart from './DeleteCart';

const CartContainer = () => {
	const user = useAppSelector((state: RootState) => state.auth.user);
	const {
		data: cartData,
		isLoading,
		isError,
		refetch,
	} = useGetCartQuery(user?._id ?? '', { skip: !user?._id });

	if (isLoading) {
		return (
			<section className='mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8' role='status' aria-label='Loading your cart'>
				<div className='animate-pulse'>
					<div className='mb-7 h-9 w-56 rounded bg-slate-200' />
					<div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]'>
						<div className='space-y-4'>
							{[0, 1].map((item) => (
								<div key={item} className='flex gap-4 rounded-2xl border border-slate-200 bg-white p-4'>
									<div className='h-28 w-28 rounded-xl bg-slate-100' />
									<div className='flex-1 space-y-3 py-2'>
										<div className='h-5 w-2/3 rounded bg-slate-100' />
										<div className='h-4 w-1/3 rounded bg-slate-100' />
										<div className='h-8 w-32 rounded bg-slate-100' />
									</div>
								</div>
							))}
						</div>
						<div className='h-64 rounded-2xl border border-slate-200 bg-white p-6'>
							<div className='h-full animate-pulse rounded-xl bg-slate-100' />
						</div>
					</div>
				</div>
			</section>
		);
	}

	if (!user?._id) {
		return <EmptyCartItem isAuthenticated={false} />;
	}

	if (isError) {
		return (
			<section className='mx-auto flex min-h-[55vh] max-w-3xl flex-col items-center justify-center px-4 py-12 text-center'>
				<AlertCircle className='h-10 w-10 text-rose-600' aria-hidden='true' />
				<h1 className='mt-4 text-2xl font-bold text-slate-950'>Your cart couldn’t load</h1>
				<p className='mt-2 text-sm text-slate-600'>Check your connection and try again.</p>
				<button
					type='button'
					onClick={() => refetch()}
					className='mt-5 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-custom-1'
				>
					Try again
				</button>
			</section>
		);
	}

	if (!cartData?.items?.length) {
		return <EmptyCartItem isAuthenticated />;
	}

	return (
		<section className='mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8' aria-label='Shopping cart'>
			<div className='mb-7'>
				<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Your selection</p>
				<h1 className='mt-2 flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight text-slate-950'>
					<ShoppingBag className='h-7 w-7 text-primary' aria-hidden='true' />
					Shopping cart
					<span className='text-lg font-medium text-slate-500'>({cartData.totalQuantity} items)</span>
				</h1>
			</div>

			<div className='grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]'>
				<div className='space-y-4' aria-label='Cart items' aria-busy={isLoading}>
					{cartData.items.map((item) => (
						<article
							key={item.id}
							className='grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[112px_minmax(0,1fr)] sm:p-5'
						>
							<div className='relative aspect-square overflow-hidden rounded-xl bg-stone-100'>
								<Image
									src={item.image}
									alt={item.title}
									fill
									sizes='(max-width: 639px) 100vw, 112px'
									className='object-cover'
								/>
							</div>

							<div className='min-w-0'>
								<div className='flex items-start justify-between gap-3'>
									<div className='min-w-0'>
										<h2 className='line-clamp-2 font-semibold leading-6 text-slate-950'>{item.title}</h2>
										<div className='mt-2 flex items-center gap-2 text-sm text-slate-600'>
											<span>Color</span>
											<span
												className='h-4 w-4 rounded-full border border-slate-300'
												style={{ backgroundColor: item.color }}
												aria-hidden='true'
											/>
											<span className='capitalize'>{item.color}</span>
										</div>
									</div>
									<DeleteCart item={item} />
								</div>

								<div className='mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-4'>
									<div>
										<p className='text-lg font-bold text-slate-950'>${item.price.toFixed(2)}</p>
										<p className='mt-1 text-xs text-slate-500'>
											{item.quantity} × ${item.price.toFixed(2)}
										</p>
										{(item.discount ?? 0) > 0 && (
											<p className='mt-1 flex items-center gap-2 text-xs'>
												<span className='text-slate-400 line-through'>${(item.originalPrice ?? item.price).toFixed(2)}</span>
												<span className='font-semibold text-emerald-700'>{item.discount}% off</span>
											</p>
										)}
									</div>
									<UpdateQuantity item={item} />
								</div>
							</div>
						</article>
					))}
					<Link href='/products' className='inline-flex rounded-md py-2 text-sm font-semibold text-primary transition-colors hover:text-slate-950'>
						Continue shopping
					</Link>
				</div>

				<OrderSummary cartData={cartData} />
			</div>
		</section>
	);
};

export default CartContainer;
