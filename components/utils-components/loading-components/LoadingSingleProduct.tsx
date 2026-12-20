import React from 'react';

const LoadingSingleProduct = () => (
	<div className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8' role='status' aria-label='Loading product details'>
		<div className='grid animate-pulse overflow-hidden rounded-3xl border border-slate-200 bg-white lg:grid-cols-2'>
			<div className='aspect-square bg-stone-100 p-8'>
				<div className='h-full w-full rounded-2xl bg-slate-200/70' />
			</div>
			<div className='space-y-6 p-6 sm:p-10'>
				<div className='h-5 w-28 rounded bg-slate-100' />
				<div className='h-10 w-4/5 rounded bg-slate-100' />
				<div className='h-5 w-2/5 rounded bg-slate-100' />
				<div className='h-24 rounded-xl bg-slate-100' />
				<div className='h-8 w-1/3 rounded bg-slate-100' />
				<div className='flex gap-3'>
					<div className='h-10 w-10 rounded-full bg-slate-100' />
					<div className='h-10 w-10 rounded-full bg-slate-100' />
					<div className='h-10 w-10 rounded-full bg-slate-100' />
				</div>
				<div className='h-12 w-full rounded-md bg-slate-100' />
			</div>
		</div>
	</div>
);

export default LoadingSingleProduct;
