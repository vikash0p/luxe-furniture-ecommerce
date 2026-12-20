'use client';
import dynamic from 'next/dynamic';
import useFurnitureSingeProductHook from '@/src/hooks/useFurnitureSingeProductHook';
import React, { useEffect, useRef, useState } from 'react';
import SingleProductCard from './SingleProductCard';
import LoadingSingleProduct from '../utils-components/loading-components/LoadingSingleProduct';
import LoadingProductSingleInformation from '../utils-components/loading-components/LoadingProductSingleInformation';
import LoadingReviewForm from '../utils-components/loading-components/LoadingReviewForm';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';

const ProductSingleInformation = dynamic(() => import('./ProductSingleInformation'), {
	loading: () => <LoadingProductSingleInformation />,
});
const ReviewForm = dynamic(() => import('../utils-components/form-components/ReviewForm'), {
	loading: () => <LoadingReviewForm />,
});

const SingleProductContainer = ({ id }: { id: string }) => {
	const { data, isError, isFetching, retryProduct } = useFurnitureSingeProductHook(id);
	const router = useRouter();
	const isInitialLoading = isFetching && !data;
	const [showReviews, setShowReviews] = useState(false);
	const reviewSectionRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (showReviews || !data?.product?._id || !reviewSectionRef.current) return;
		if (typeof IntersectionObserver === 'undefined') {
			setShowReviews(true);
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setShowReviews(true);
					observer.disconnect();
				}
			},
			{ rootMargin: '350px 0px' }
		);
		observer.observe(reviewSectionRef.current);
		return () => observer.disconnect();
	}, [data?.product?._id, showReviews]);

	if (isError && !data) {
		return (
			<div className='flex min-h-[50vh] flex-col items-center justify-center gap-4 px-5 py-16 text-center' role='alert'>
				<h2 className='text-xl font-bold text-slate-900'>We couldn’t load this product</h2>
				<p className='max-w-md text-sm leading-6 text-slate-500'>Please try again, or return to the furniture collection.</p>
				<div className='flex flex-wrap justify-center gap-3'>
					<Button onClick={retryProduct}>Try again</Button>
					<Button variant='outline' onClick={() => router.push('/products')}>Browse products</Button>
				</div>
			</div>
		);
	}

	if (data && !data.product) {
		return <SingleProductCard product={undefined} review={[]} />;
	}

	return (
		<div className='pb-8'>
			{isInitialLoading ? (
				<LoadingSingleProduct />
			) : (
				<SingleProductCard product={data?.product} review={data?.review} />
			)}
			{isInitialLoading ? (
				<LoadingProductSingleInformation />
			) : (
				<ProductSingleInformation product={data?.product} />
			)}
			<div ref={reviewSectionRef}>
				{isInitialLoading ? (
					<LoadingReviewForm />
				) : showReviews ? (
					<ReviewForm
						key={data?.product?._id}
						productId={data?.product?._id}
						review={data?.review}
					/>
				) : (
					<LoadingReviewForm />
				)}
			</div>
			{isFetching && data && (
				<p className='sr-only' role='status'>Refreshing product information</p>
			)}
		</div>
	);
};

export default SingleProductContainer;
