'use client';

const ProductLoading = () => {
	return Array.from({ length: 12 }).map((_, index) => (
		<div
			key={index}
			className='overflow-hidden rounded-2xl border border-slate-200 bg-white animate-pulse'
		>
			<div className='relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-slate-100'>
				<svg
					className='h-10 w-10 text-slate-200'
					aria-hidden='true'
					xmlns='http://www.w3.org/2000/svg'
					fill='currentColor'
					viewBox='0 0 20 18'
				>
					<path d='M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z' />
				</svg>
			</div>
			<div className='space-y-3 p-4'>
				<div className='mb-2 h-5 w-3/4 rounded bg-slate-100'></div>
				<div className='h-4 w-1/3 rounded bg-slate-100'></div>
				<div className='h-4 w-full rounded bg-slate-100'></div>
				<div className='mt-4 h-10 w-full rounded-md bg-slate-100'></div>
			</div>
		</div>
	));
};

export default ProductLoading;
