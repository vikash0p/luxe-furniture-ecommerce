'use client';

import React, { useEffect, useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';

const ProductShare = () => {
	const [copied, setCopied] = useState(false);
	const [supportsShare, setSupportsShare] = useState(false);

	useEffect(() => {
		setSupportsShare(typeof navigator !== 'undefined' && !!navigator.share);
	}, []);

	const shareProduct = async () => {
		const shareData = {
			title: document.title,
			url: window.location.href,
		};

		try {
			if (navigator.share) {
				await navigator.share(shareData);
				return;
			}

			await navigator.clipboard.writeText(shareData.url);
			setCopied(true);
			ToastSuccess('Product link copied.');
			window.setTimeout(() => setCopied(false), 2000);
		} catch (error) {
			if (error instanceof Error && error.name === 'AbortError') return;
			ToastError('Could not share this product. Please try again.');
		}
	};

	return (
		<button
			type='button'
			onClick={shareProduct}
			className='inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-primary hover:text-primary'
			aria-label={copied ? 'Product link copied' : 'Share product'}
		>
			{copied ? <Check className='h-4 w-4' aria-hidden='true' /> : supportsShare ? <Share2 className='h-4 w-4' aria-hidden='true' /> : <Copy className='h-4 w-4' aria-hidden='true' />}
			{copied ? 'Copied' : 'Share product'}
		</button>
	);
};

export default ProductShare;
