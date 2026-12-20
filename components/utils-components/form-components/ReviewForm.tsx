'use client';
import React, { useState, useTransition } from 'react';
import { useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';
import { useRouter } from 'next/navigation';
import { LiaStar, LiaStarSolid } from 'react-icons/lia';
import UserReview from '../../userComponents/UserReivew';
import { CircleUserRound } from 'lucide-react';
import ReviewDiffDate from '../../productComponent/ReviewDiffDate';
export interface ReviewData {
	userId: string;
	productId: string;
	comment: string;
	rating: number;
	date?: string;
}

export const dynamic = 'force-dynamic';

const ReviewForm = ({
	productId,
	review,
}: {
	productId: string | undefined;
	review?: ReviewData[] | undefined;
}) => {
	const { push } = useRouter();
	const [isPending, startTransition] = useTransition();
	const user = useAppSelector((state: RootState) => state.auth.user);
	const [rating, setRating] = useState(0);
	const [comment, setComment] = useState('');

	const [reviewList, setReviewList] = useState<ReviewData[]>(
		() => review?.slice().reverse() ?? []
	);

	// Helper: Star Renderer
	const renderStars = () =>
		Array.from({ length: 5 }, (_, index) => {
			const starValue = index + 1;
			return (
				<button
					type='button'
					key={index}
					aria-label={`Rate ${starValue} star${starValue === 1 ? '' : 's'}`}
					aria-pressed={rating === starValue}
					className={`text-2xl transition-colors ${
						starValue <= rating ? 'text-orange-500' : 'text-gray-300'
					}`}
					onClick={() => setRating(starValue)}
				>
					{starValue <= rating ? <LiaStarSolid /> : <LiaStar />}
				</button>
			);
		});

	// Submit Review
	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (!user?._id) {
			ToastError('Please login to add a review.');
			push('/login');
			return;
		}

		if (!productId) {
			ToastError('Product ID is missing.');
			return;
		}

		if (!rating) {
			ToastError('Rating is required.');
			return;
		}

		startTransition(async () => {
			const args: Omit<ReviewData, '_id'> = {
				userId: user._id,
				productId,
				comment,
				rating,
			};

			try {
				const response = await fetch(
					`https://backend-house.vercel.app/reviews`,
					{
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify(args),
					}
				);

				const data = await response.json();

				if (response.ok && data.success) {
					ToastSuccess('Review added successfully!');
					setRating(0);
					setComment('');
					setReviewList((prev) => [
						{ ...args, date: new Date().toISOString() },
						...(prev || []),
					]);
				} else {
					ToastError(data.message || 'Failed to add review.');
				}
			} catch (error) {
				console.error('Error adding review:', error);
				ToastError('Something went wrong. Please try again later.');
			}
		});
	};

	return (
		<div id='reviews' className='mx-auto my-10 max-w-7xl scroll-mt-24 space-y-6 px-4 sm:px-6 lg:px-8'>
			{/* Add Review Form */}
			<div className='w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7'>
				<h2 className='mb-5 text-lg font-bold text-slate-900'>
					Add a Review
				</h2>
				<form onSubmit={handleSubmit}>
					{/* Rating Section */}
					<div className='mb-5'>
						<p className='mb-2 text-sm font-medium text-slate-600' id='rating-label'>
							Your Rating
						</p>
						<div id='rating' className='flex items-center gap-1' role='group' aria-labelledby='rating-label'>
							{renderStars()}
						</div>
					</div>

					{/* Comment Section */}
					<label
						htmlFor='review'
						className='mb-2 block text-sm font-medium text-slate-600'
					>
						Your Review
					</label>
					<textarea
						id='review'
						rows={4}
						className='w-full resize-y rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10'
						placeholder='Write your review here...'
						value={comment}
						onChange={(e) => setComment(e.target.value)}
						required
					></textarea>

					{/* Submit Button */}
					<div className='mt-4 flex justify-end'>
						<button
							type='submit'
							className={`rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-custom-1 ${
								!rating || !comment || isPending
									? 'opacity-50 cursor-not-allowed'
									: ''
							}`}
							disabled={!rating || !comment || isPending}
						>
							{isPending ? 'Submitting...' : 'Submit Review'}
						</button>
					</div>
				</form>
			</div>

			{/* Display Reviews */}
			<section className='space-y-3' aria-label='Customer reviews'>
				<h2 className='text-lg font-bold text-slate-900'>Customer reviews</h2>
				<div className='space-y-3'>
					{reviewList.length === 0 ? (
						<p className='rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500'>
							No reviews yet. Be the first to share your experience.
						</p>
					) : (
						reviewList.map((review, index) => (
							<div
								key={`${review.userId}-${review.date ?? index}`}
								className='flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6'
							>
								<div className='shrink-0 rounded-full bg-slate-100 p-2 text-slate-500'>
									<CircleUserRound size={28} aria-hidden='true' />
								</div>
								<div className='min-w-0 space-y-2'>
									<UserReview rating={review.rating} />
									<ReviewDiffDate date={review.date} />
									<p className='break-words text-sm leading-6 text-slate-700'>{review.comment}</p>
								</div>
								</div>
						))
					)}
				</div>
			</section>
		</div>
	);
};

export default ReviewForm;
