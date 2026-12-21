import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';

const AddAddressButton = ({
	hasSelectedAddress,
}: {
	hasSelectedAddress: boolean;
}) => (
	<div className='mt-6 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between'>
		<Link
			href='/addAddress'
			className='flex min-h-24 items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-white p-5 transition-colors hover:border-primary/50 hover:bg-rose-50/40'
		>
			<span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-primary'>
				<Plus className='h-5 w-5' aria-hidden='true' />
			</span>
			<span>
				<span className='block font-semibold text-slate-900'>Add a new address</span>
				<span className='mt-1 block text-sm text-slate-500'>Save another delivery destination</span>
			</span>
		</Link>

		{hasSelectedAddress ? (
			<Link
				href='/checkout'
				className='inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-custom-1'
			>
				Continue to checkout <ArrowRight className='h-4 w-4' aria-hidden='true' />
			</Link>
		) : (
			<p className='text-sm text-slate-500'>Select an address to continue to checkout.</p>
		)}
	</div>
);

export default AddAddressButton;
