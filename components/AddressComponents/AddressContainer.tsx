'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';
import { useGetAddressesByUserQuery } from '@/reducer/features/address/addressApi';
import LoadingContainer from '../reusableComponents/LoadingContainer';
import AddAddressButton from './AddAddressButton';
import AddressCard from './AddressCard';

const AddressContainer = () => {
	const user = useAppSelector((state: RootState) => state.auth.user);
	const selectedAddress = useAppSelector((state: RootState) => state.address.addresses);
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const {
		data: addresses,
		isLoading,
	
		error,
	} = useGetAddressesByUserQuery(user?._id ?? '', { skip: !user?._id });

	console.log(`⭐ fileName ~ AddressContainer & line no. ~ 24 var:`, error);

	useEffect(() => {
		setSelectedId(
			selectedAddress?._id &&
				addresses?.some((address) => address._id === selectedAddress._id)
				? selectedAddress._id
				: null
		);
	}, [addresses, selectedAddress?._id]);

	if (!user?._id) {
		return (
			<section className='mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-12 text-center'>
				<h1 className='text-2xl font-bold tracking-tight text-slate-950'>Sign in to manage your addresses</h1>
				<p className='mt-2 max-w-md text-sm leading-6 text-slate-600'>
					Your saved delivery addresses are available after you sign in.
				</p>
				<Link href='/login' className='mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-custom-1'>
					Sign in
				</Link>
			</section>
		);
	}

	if (isLoading) {
		return <LoadingContainer />;
	}



	return (
		<section className='mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8'>
			<div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
				<div>
					<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Your account</p>
					<h1 className='mt-2 text-3xl font-bold tracking-tight text-slate-950'>Delivery addresses</h1>
					<p className='mt-2 text-sm text-slate-600'>Choose a saved address or add a new one for checkout.</p>
				</div>
			</div>

			{addresses?.length ? (
				<div className='mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
					{addresses.map((address) => (
						<AddressCard
							key={address._id}
							address={address}
							isSelected={selectedId === address._id}
							onSelect={setSelectedId}
						/>
					))}
				</div>
			) : (
				<div className='mt-7 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center'>
					<h2 className='text-lg font-bold text-slate-950'>No saved addresses yet</h2>
					<p className='mt-2 text-sm text-slate-600'>Add a delivery address to make checkout quicker.</p>
				</div>
			)}

			<AddAddressButton
				hasSelectedAddress={Boolean(selectedId)}
			/>
		</section>
	);
};

export default AddressContainer;
