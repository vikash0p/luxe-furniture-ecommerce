'use client';
import React from 'react';
import { ProductLayoutProps } from '@/src/types/productInterface';
import { usePathname } from 'next/navigation';
import SidebarAdBanner from '@/components/productComponent/SidebarAdBanner';

const ProductLayout: React.FC<ProductLayoutProps> = ({
	children,
	sidebar,
	topBar,
}) => {
	const pathname = usePathname();

	return (
		<section className='bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-50/70 via-stone-50 to-[#f6f5f2]'>
			{pathname === '/products' ? (
				<div className='flex min-h-screen w-full flex-col gap-4 pb-12'>
					{/* Top Bar */}
					<div className='w-full px-4 pt-5 sm:px-6 lg:px-8 lg:mb-4'>{topBar}</div>

					{/* Content Section */}
					<div className='mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:gap-6 lg:px-8'>
						{/* Sidebar */}
						<aside className='h-auto w-full lg:w-[20%]'>
							{sidebar}
							<div className='hidden lg:block'>
								<SidebarAdBanner />
							</div>
						</aside>

						{/* Main Content */}
						<main className='w-full rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm lg:w-[80%]'>
							{children}
						</main>
					</div>
				</div>
			) : (
				<div>{children}</div>
			)}
		</section>
	);
};

export default ProductLayout;
