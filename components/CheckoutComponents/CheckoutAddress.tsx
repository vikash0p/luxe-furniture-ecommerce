'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MapPin, Pencil, Plus } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';

const CheckoutAddress = () => {
	const address = useAppSelector((state: RootState) => state.address.addresses);
	const [showForm, setShowForm] = useState(false);
	const [instruction, setInstruction] = useState('');
	const [storageNotice, setStorageNotice] = useState('');

	useEffect(() => {
		try {
			setInstruction(localStorage.getItem('deliveryInstruction') ?? '');
		} catch (error) {
			console.error('Unable to load delivery instructions:', error);
			setStorageNotice('Browser storage is unavailable; this note cannot be saved.');
		}
	}, []);

	const saveInstruction = () => {
		try {
			localStorage.setItem('deliveryInstruction', instruction.trim());
			setInstruction(instruction.trim());
			setStorageNotice('Saved on this device only. This note is not included with your order.');
			setShowForm(false);
		} catch (error) {
			console.error('Unable to save delivery instructions:', error);
			setStorageNotice('Could not save this note in your browser.');
		}
	};

	if (!address) {
		return (
			<div className='rounded-xl border border-dashed border-slate-300 bg-stone-50 p-5'>
				<p className='text-sm text-slate-600'>Choose a delivery address to continue.</p>
				<Link href='/address' className='mt-4 inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-custom-1'>
					<Plus className='h-4 w-4' aria-hidden='true' /> Select address
				</Link>
			</div>
		);
	}

	return (
		<div className='space-y-4'>
			<div className='flex flex-col gap-4 rounded-xl border border-slate-200 bg-stone-50 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5'>
				<div className='flex min-w-0 items-start gap-3'>
					<span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm'>
						<MapPin className='h-5 w-5' aria-hidden='true' />
					</span>
					<div className='min-w-0'>
						<div className='flex flex-wrap items-center gap-2'>
							<p className='font-semibold text-slate-950'>Delivering to {address.name}</p>
							{address.addressType && (
								<span className='rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-600'>
									{address.addressType}
								</span>
							)}
						</div>
						<p className='mt-1 text-sm leading-6 text-slate-600'>
							{address.street}, {address.city}, {address.state} {address.postalCode}, {address.country}
						</p>
						<p className='mt-1 text-sm text-slate-500'>Phone: {address.mobile}</p>
					</div>
				</div>
				<Link href='/address' className='inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100'>
					<Pencil className='h-3.5 w-3.5' aria-hidden='true' /> Change
				</Link>
			</div>

			{showForm ? (
				<div className='space-y-3 rounded-xl border border-slate-200 p-4'>
					<label htmlFor='delivery-instruction' className='text-sm font-semibold text-slate-800'>
						Order note <span className='font-normal text-slate-500'>(saved on this device only)</span>
					</label>
					<Textarea
						id='delivery-instruction'
						value={instruction}
						onChange={(event) => {
							setInstruction(event.target.value);
							setStorageNotice('');
						}}
						rows={3}
						maxLength={500}
						placeholder='Add a personal note for your reference'
						className='resize-y text-sm'
					/>
					<div className='flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center'>
						<p className='text-xs text-slate-500'>{instruction.length}/500 characters</p>
						<div className='flex justify-end gap-2'>
							<button type='button' onClick={() => setShowForm(false)} className='h-9 rounded-md px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100'>
								Cancel
							</button>
							<button type='button' onClick={saveInstruction} className='h-9 rounded-md bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800'>
								Save note
							</button>
						</div>
					</div>
				</div>
			) : (
				<div className='flex flex-wrap items-center justify-between gap-3'>
					{instruction ? (
						<p className='min-w-0 flex-1 text-sm text-slate-600'>
							<span className='font-semibold text-slate-800'>Your note:</span> {instruction}
						</p>
					) : (
						<p className='text-sm text-slate-500'>Add a private note for your reference, if needed.</p>
					)}
					<button type='button' onClick={() => setShowForm(true)} className='rounded-md px-3 py-2 text-sm font-semibold text-primary hover:bg-rose-50'>
						{instruction ? 'Edit note' : 'Add a note'}
					</button>
				</div>
			)}
			{storageNotice && (
				<p role='status' aria-live='polite' className='text-xs text-slate-500'>{storageNotice}</p>
			)}
		</div>
	);
};

export default CheckoutAddress;
