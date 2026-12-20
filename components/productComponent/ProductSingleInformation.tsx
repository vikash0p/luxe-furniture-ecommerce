'use client';

import React, { useState } from 'react';
import { Product } from '@/src/types/productInterface';

type Tab = 'description' | 'details';

const ProductSingleInformation = ({ product }: { product: Product | undefined }) => {
	const [activeTab, setActiveTab] = useState<Tab>('description');

	if (!product) return null;

	return (
		<section className='mx-auto my-8 max-w-7xl px-4 sm:px-6 lg:px-8' aria-label='Product information'>
			<div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
				<div className='border-b border-slate-200 px-5 sm:px-8'>
					<div role='tablist' aria-label='Product information sections' className='flex gap-6'>
						{([
							['description', 'Description'],
							['details', 'Specifications'],
						] as const).map(([tab, label]) => (
							<button
								key={tab}
								type='button'
								role='tab'
								id={`product-tab-${tab}`}
								aria-selected={activeTab === tab}
								aria-controls='product-tab-panel'
								onClick={() => setActiveTab(tab)}
								className={`border-b-2 px-1 py-4 text-sm font-semibold transition-colors ${
									activeTab === tab
										? 'border-primary text-primary'
										: 'border-transparent text-slate-500 hover:text-slate-900'
								}`}
							>
								{label}
							</button>
						))}
					</div>
				</div>

				<div
					id='product-tab-panel'
					role='tabpanel'
					aria-labelledby={`product-tab-${activeTab}`}
					className='min-h-40 px-5 py-6 sm:px-8 sm:py-8'
				>
					{activeTab === 'description' ? (
						<div className='max-w-3xl space-y-3'>
							<h2 className='text-lg font-bold text-slate-900'>{product.title}</h2>
							<p className='text-sm leading-7 text-slate-600'>{product.about}</p>
							{product.description && (
								<p className='text-sm leading-7 text-slate-600'>{product.description}</p>
							)}
						</div>
					) : (
						<dl className='grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3'>
							{[
								['Material', product.material],
								['Dimensions', `${product.dimension?.height || '—'} × ${product.dimension?.width || '—'} × ${product.dimension?.length || '—'}`],
								['Weight', `${product.weight} kg`],
								['Brand', product.brand],
								['Category', product.category],
								['Origin', product.origin],
							].map(([label, value]) => (
								<div key={label} className='border-b border-slate-100 pb-3'>
									<dt className='text-xs font-semibold uppercase tracking-wider text-slate-400'>{label}</dt>
									<dd className='mt-1 text-sm font-medium capitalize text-slate-800'>{value || 'Not specified'}</dd>
								</div>
							))}
						</dl>
					)}
				</div>
			</div>
		</section>
	);
};

export default ProductSingleInformation;
