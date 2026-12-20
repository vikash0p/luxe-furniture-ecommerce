import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'next-view-transitions';
const ReusableBanner = () => {
	return (
		<section className='w-full border-b border-stone-200 bg-gradient-to-r from-stone-100 via-white to-rose-50'>
			<div className='mx-auto flex min-h-28 max-w-7xl flex-col items-start justify-center gap-3 px-4 py-5 sm:px-6 lg:px-8'>
				{/* Text and Heading Section */}
				<div className='space-y-2'>
					<h1 className='text-xl font-bold tracking-tight text-slate-950 sm:text-2xl md:text-3xl'>
						Discover the details
					</h1>
					<nav aria-label='Breadcrumb' className='flex items-center gap-2 text-sm text-slate-500'>
						<Link href='/' className='transition-colors hover:text-primary'>
							Home
						</Link>
						<ChevronRight className='text-slate-400' size={16} aria-hidden='true' />
						<Link href='/products' className='transition-colors hover:text-primary'>
							Shop
						</Link>
						<ChevronRight className='text-slate-400' size={16} aria-hidden='true' />
						<span className='font-medium text-slate-800' aria-current='page'>Product</span>
					</nav>
				</div>
			</div>
		</section>
	);
};

export default ReusableBanner;
