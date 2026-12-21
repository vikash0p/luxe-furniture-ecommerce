'use client';

import { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { Address } from '@/src/types/addressType';
import { useAppDispatch } from '@/reducer/hooks';
import { addAddress } from '@/reducer/features/address/addressSlice';
import { useChooseAddressMutation } from '@/reducer/features/address/addressApi';
import { ToastError } from '@/src/utils/ReactToastify';
import AddressDelete from './AddressDelete';

type Props = {
	address: Address;
	isSelected: boolean;
	onSelect: (id: string) => void;
};

const AddressCard = ({ address, isSelected, onSelect }: Props) => {
	const dispatch = useAppDispatch();
	const [chooseAddress, { isLoading }] = useChooseAddressMutation();
	const [selectionError, setSelectionError] = useState('');

	const handleAddressSelect = async () => {
		if (isSelected || isLoading) return;
		setSelectionError('');

		try {
			await chooseAddress(address._id).unwrap();
			dispatch(addAddress(address));
			onSelect(address._id);
		} catch (error) {
			console.error('Failed to select address:', error);
			setSelectionError('Could not select this address. Please try again.');
			ToastError('Failed to select address.');
		}
	};

	return (
		<article
			className={`rounded-2xl border bg-white p-5 shadow-sm transition-colors ${
				isSelected ? 'border-primary ring-2 ring-primary/10' : 'border-slate-200 hover:border-slate-300'
			}`}
		>
			<div className='flex items-start justify-between gap-3'>
				<div className='min-w-0'>
					<h2 className='truncate font-bold text-slate-950'>{address.name}</h2>
					<span className='mt-2 inline-flex rounded-md bg-rose-50 px-2.5 py-1 text-xs font-semibold text-primary'>
						{address.addressType || 'Address'}
					</span>
				</div>
				<input
					type='radio'
					name='selectedAddress'
					checked={isSelected}
					onChange={handleAddressSelect}
					disabled={isLoading}
					className='mt-1 h-4 w-4 accent-primary'
					aria-label={`Choose ${address.addressType || 'delivery'} address for ${address.name}`}
				/>
			</div>

			<div className='mt-4 space-y-2 text-sm leading-5 text-slate-600'>
				<p className='flex items-start gap-2'>
					<MapPin className='mt-0.5 h-4 w-4 shrink-0 text-slate-400' aria-hidden='true' />
					<span>
						{address.street}, {address.city}, {address.state} {address.postalCode}, {address.country}
					</span>
				</p>
				<p className='flex items-center gap-2'>
					<Phone className='h-4 w-4 shrink-0 text-slate-400' aria-hidden='true' />
					<span>{address.mobile}</span>
				</p>
			</div>

			<div className='mt-5 flex min-h-8 items-center justify-between border-t border-slate-100 pt-4'>
				<p aria-live='polite' className='text-xs font-medium text-primary'>
					{selectionError || (isSelected ? 'Selected for checkout' : '')}
				</p>
				<AddressDelete
					addressId={address._id}
					label={`${address.addressType || 'saved'} address for ${address.name}`}
				/>
			</div>
		</article>
	);
};

export default AddressCard;
