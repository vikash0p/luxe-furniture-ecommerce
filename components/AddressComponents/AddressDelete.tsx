'use client';
import { useDeleteAddressMutation } from '@/reducer/features/address/addressApi';
import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';
import { removeAddress } from '@/reducer/features/address/addressSlice';
import { useAppDispatch, useAppSelector } from '@/reducer/hooks';
import type { RootState } from '@/reducer/store';
import { Trash2 } from 'lucide-react';

const AddressDelete = ({
	addressId,
	label,
}: {
	addressId: string;
	label: string;
}) => {
	const dispatch = useAppDispatch();
	const selectedAddress = useAppSelector((state: RootState) => state.address.addresses);
	const [deleteAddress, { isLoading }] = useDeleteAddressMutation();

	const deleteHandler = async () => {
		try {
			await deleteAddress(addressId).unwrap();
			if (selectedAddress?._id === addressId) {
				dispatch(removeAddress());
			}
			ToastSuccess('Address deleted successfully!');
		} catch (error) {
			console.error(error);
			ToastError('Failed to delete address.');
		}
	};

	return (
		<button
			type='button'
			onClick={deleteHandler}
			aria-label={`Delete ${label}`}
			className='rounded-md p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50'
			disabled={isLoading}
		>
			<Trash2 className='h-4 w-4' aria-hidden='true' />
		</button>
	);
};

export default AddressDelete;
