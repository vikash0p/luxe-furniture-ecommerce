'use client';

import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import Link from 'next/link';
import { ArrowLeft, LoaderCircle } from 'lucide-react';
import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';
import { useAddAddressMutation } from '@/reducer/features/address/addressApi';
import { useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';
import { useRouter } from 'next/navigation';
import AddressInput from './AddressInput';

const addressTypes = ['Home', 'Work', 'Billing', 'Shipping'];

const AddressForm = () => {
	const [address, setAddress] = useState({
		name: '',
		street: '',
		city: '',
		state: '',
		postalCode: '',
		country: '',
		mobile: '',
		addressType: 'Home',
	});
	const [addAddress, { isLoading }] = useAddAddressMutation();
	const user = useAppSelector((state: RootState) => state.auth.user);
	const router = useRouter();

	const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = event.target;
		setAddress((current) => ({ ...current, [name]: value }));
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!user?._id) {
			ToastError('Sign in before saving a delivery address.');
			router.push('/login');
			return;
		}

		try {
			await addAddress({
				userId: user._id,
				...address,
			}).unwrap();
			ToastSuccess('Address saved successfully.');
			router.push('/address');
		} catch (error) {
			console.error('Error saving address:', error);
			ToastError('Could not save your address. Please try again.');
		}
	};

	if (!user?._id) {
		return (
			<section className='mx-auto flex min-h-[55vh] max-w-3xl flex-col items-center justify-center px-4 py-12 text-center'>
				<h1 className='text-2xl font-bold text-slate-950'>Sign in to add a delivery address</h1>
				<p className='mt-2 text-sm text-slate-600'>Your saved delivery details are connected to your account.</p>
				<Link href='/login' className='mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-white hover:bg-custom-1'>
					Sign in
				</Link>
			</section>
		);
	}

	return (
		<section className='mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8'>
			<Link
				href='/address'
				className='inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-primary'
			>
				<ArrowLeft className='h-4 w-4' aria-hidden='true' />
				Back to addresses
			</Link>

			<form
				onSubmit={handleSubmit}
				className='mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm'
			>
				<div className='border-b border-slate-100 px-5 py-6 sm:px-8'>
					<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Delivery details</p>
					<h1 className='mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl'>
						Add a delivery address
					</h1>
					<p className='mt-2 text-sm leading-6 text-slate-600'>
						Use an address where someone can receive your order.
					</p>
				</div>

				<div className='grid gap-5 p-5 sm:grid-cols-2 sm:p-8'>
					<div className='sm:col-span-2'>
						<AddressInput
							label='Full name'
							name='name'
							value={address.name}
							onChange={handleInputChange}
							placeholder='Name of the person receiving the order'
							autoComplete='name'
							required
						/>
					</div>
					<div className='sm:col-span-2'>
						<AddressInput
							label='Street address'
							name='street'
							value={address.street}
							onChange={handleInputChange}
							placeholder='House number and street'
							autoComplete='street-address'
							required
						/>
					</div>
					<AddressInput
						label='City'
						name='city'
						value={address.city}
						onChange={handleInputChange}
						placeholder='City'
						autoComplete='address-level2'
						required
					/>
					<AddressInput
						label='State or region'
						name='state'
						value={address.state}
						onChange={handleInputChange}
						placeholder='State or region'
						autoComplete='address-level1'
						required
					/>
					<AddressInput
						label='Postal code'
						name='postalCode'
						value={address.postalCode}
						onChange={handleInputChange}
						placeholder='Postal code'
						autoComplete='postal-code'
						required
					/>
					<AddressInput
						label='Country'
						name='country'
						value={address.country}
						onChange={handleInputChange}
						placeholder='Country'
						autoComplete='country-name'
						required
					/>
					<AddressInput
						label='Mobile number'
						name='mobile'
						type='tel'
						value={address.mobile}
						onChange={handleInputChange}
						placeholder='Phone number for delivery'
						autoComplete='tel'
						required
					/>
					<div>
						<label htmlFor='addressType' className='block text-sm font-semibold text-slate-800'>
							Address type
						</label>
						<select
							id='addressType'
							name='addressType'
							value={address.addressType}
							onChange={(event) =>
								setAddress((current) => ({
									...current,
									addressType: event.target.value,
								}))
							}
							className='mt-2 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10'
							required
						>
							{addressTypes.map((type) => (
								<option key={type} value={type}>{type}</option>
							))}
						</select>
					</div>
				</div>

				<div className='flex flex-col-reverse gap-3 border-t border-slate-100 bg-stone-50/70 px-5 py-4 sm:flex-row sm:justify-end sm:px-8'>
					<Link
						href='/address'
						className='inline-flex h-11 items-center justify-center rounded-md border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50'
					>
						Cancel
					</Link>
					<button
						type='submit'
						disabled={isLoading}
						className='inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-custom-1 disabled:cursor-not-allowed disabled:opacity-60'
					>
						{isLoading && <LoaderCircle className='h-4 w-4 animate-spin' aria-hidden='true' />}
						{isLoading ? 'Saving address…' : 'Save address'}
					</button>
				</div>
			</form>
		</section>
	);
};

export default AddressForm;
