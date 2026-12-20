'use client';
import { Review } from '@/src/types/productInterface';
import React from 'react';
import { LiaStar, LiaStarHalfAltSolid, LiaStarSolid } from 'react-icons/lia';
const ProductRating = ({ review }: { review?: Review[] | undefined }) => {
	const averageRating =
		review && review.length > 0
			? review.reduce((total, review) => total + review.rating, 0) /
			  review.length
			: 0;
	// const {rating}=product

	const stars = Array.from({ length: 5 }, (_, index) => {
		const starValue = index + 1;
		return (
			<span key={index}>
				{starValue <= averageRating ? (
					<LiaStarSolid />
				) : starValue - averageRating < 1 ? (
					<LiaStarHalfAltSolid />
				) : (
					<LiaStar />
				)}
			</span>
		);
	});

	return (
		<a
			href='#reviews'
			className='inline-flex items-center gap-1.5 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary'
			aria-label={
				review?.length
					? `${averageRating.toFixed(1)} out of 5 from ${review.length} reviews. Read reviews.`
					: 'No reviews yet. Be the first to review this product.'
			}
		>
			<span className='flex text-lg text-amber-500' aria-hidden='true'>{stars}</span>
			<span className='text-sm font-semibold text-slate-700'>
				{review?.length ? averageRating.toFixed(1) : 'New'}
			</span>
			<span className='text-sm text-slate-500'>
				({review?.length ? `${review.length} reviews` : 'Be the first to review'})
			</span>
		</a>
	);
};

export default ProductRating;
