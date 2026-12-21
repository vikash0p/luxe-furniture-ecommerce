'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { paymentOptions } from './Checkout-data';
import { usePlaceOrderMutation } from '@/reducer/features/order/orderApi';
import { useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';
import { ToastError } from '@/src/utils/ReactToastify';
import { useRouter } from 'next/navigation';
import BaseSubmitButton from '../utils-components/button-components/BaseSubmitButton';

const CheckoutPayment = () => {

	const [selectedPayment, setSelectedPayment] = useState('COD');
	const [submitError, setSubmitError] = useState('');
	const router = useRouter();
	const [placeOrder, { isLoading }] = usePlaceOrderMutation();
	const { user } = useAppSelector((state: RootState) => state.auth);
	const { addresses } = useAppSelector((state: RootState) => state.address);
	const canPlaceOrder = Boolean(user?._id && addresses?._id);

	const handlePaymentSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setSubmitError('');

		if (!user?._id) {
			ToastError('Sign in before placing your order.');
			router.push('/login');
			return;
		}

		if (!addresses?._id) {
			ToastError('Choose a delivery address before placing your order.');
			router.push('/address');
			return;
		}

		if (selectedPayment !== 'COD') {
			setSubmitError('This payment method is not available yet.');
			return;
		}

		try {
			await placeOrder({
				userId: user._id,
				shippingAddressId: addresses._id,
				paymentMethod: selectedPayment,
			}).unwrap();
			router.push('/order-success');
		} catch (error) {
			console.error('Order submission error:', error);
			setSubmitError('We couldn’t place your order. Please try again.');
			ToastError('Order submission failed. Please try again.');
		}
	};

	return (
		<Card className='w-full border-0 shadow-none'>
			<CardHeader className='px-0 pt-0'>
				<CardTitle className='text-lg font-bold text-slate-950'>Choose how to pay</CardTitle>
			</CardHeader>
			<CardContent className='px-0 pb-0'>
				<form onSubmit={handlePaymentSubmit} aria-busy={isLoading}>
					<RadioGroup
						value={selectedPayment}
						onValueChange={setSelectedPayment}
						className='grid gap-3'
					>
						{paymentOptions.map((option) => {
							const isAvailable = option.name === 'COD';
							return (
								<div
									key={option.id}
									className={`flex items-center gap-3 rounded-xl border p-4 ${
										selectedPayment === option.name
											? 'border-primary bg-rose-50/60'
											: 'border-slate-200'
									} ${!isAvailable ? 'opacity-55' : ''}`}
								>
									<RadioGroupItem
										value={option.name}
										id={`payment-${option.name}`}
										disabled={!isAvailable || isLoading}
									/>
									<Label
										htmlFor={`payment-${option.name}`}
										className={`flex flex-1 items-center justify-between gap-3 ${
											isAvailable ? 'cursor-pointer' : 'cursor-not-allowed'
										}`}
									>
										<span>
											<span className='block text-sm font-semibold text-slate-900'>
												{option.paymentMode}
											</span>
											<span className='mt-1 block text-xs font-normal text-slate-500'>
												{isAvailable ? 'Pay when your order arrives' : 'Temporarily unavailable'}
											</span>
										</span>
									</Label>
								</div>
							);
						})}
					</RadioGroup>

					<div className='mt-4 flex items-start gap-3 rounded-xl bg-slate-50 p-4'>
						<ShieldCheck className='mt-0.5 h-4 w-4 shrink-0 text-emerald-700' aria-hidden='true' />
						<p className='text-xs leading-5 text-slate-600'>
							Card and UPI checkout are unavailable until a secure payment provider is configured. No card details are collected here.
						</p>
					</div>

					{submitError && (
						<p role='alert' className='mt-4 flex items-center gap-2 text-sm text-rose-700'>
							<AlertCircle className='h-4 w-4 shrink-0' aria-hidden='true' />
							{submitError}
						</p>
					)}

					<BaseSubmitButton
						className='mt-5 w-full'
						disabled={!selectedPayment || isLoading || !canPlaceOrder}
						variant='default'
						size='lg'
						ariaLabel={
							!user?._id
								? 'Sign in to place your order'
								: !addresses?._id
									? 'Select a delivery address to place your order'
									: 'Place order with cash on delivery'
						}
						baseChildren={
							isLoading ? (
								<>
									<Loader2 className='mr-2 h-5 w-5 animate-spin' aria-hidden='true' />
									Placing order…
								</>
							) : !user?._id ? (
								'Sign in to continue'
							) : !addresses?._id ? (
								'Choose a delivery address'
							) : 'Place order'
						}
					/>
				</form>
			</CardContent>
		</Card>
	);
};

export default CheckoutPayment;
