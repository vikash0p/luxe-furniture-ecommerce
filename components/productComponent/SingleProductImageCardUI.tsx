import Image from 'next/image';
import React from 'react';
import { Product } from '@/src/types/productInterface';
export default function SingleProductImageCardUI({
	product,
}: {
	product: Product;
}) {
	return (
		<div className='bg-gradient-to-br from-stone-100 via-stone-50 to-rose-50/50 p-4 sm:p-8 lg:p-10'>
			<div className='group relative h-full min-h-[320px] overflow-hidden rounded-2xl bg-white/70'>
				<div className='relative aspect-square w-full'>
					<Image
						src={product.image}
						alt={product.title}
						fill
						className='object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03] sm:p-8'
						sizes='(max-width: 768px) 100vw, 50vw'
						priority
						quality={85}
					/>
				</div>
				{product.discount > 0 && (
					<div className='absolute left-4 top-4 rounded-md bg-emerald-700 px-3 py-1.5 text-sm font-bold text-white shadow-md'>
						Save {product.discount}%
					</div>
				)}
			</div>
		</div>
	);
}
