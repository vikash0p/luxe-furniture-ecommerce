import { FaQuoteLeft, FaStar, FaStarHalfAlt } from 'react-icons/fa';

const reviews = [
	{
		name: 'Alice',
		comment: 'Best furniture ever! Comfortable and stylish.',
		rating: 5,
		product: 'Modern Sofa',
	},
	{
		name: 'Bob',
		comment: 'Amazing quality and service! Highly recommended.',
		rating: 4.5,
		product: 'Wooden Dining Table',
	},
	{
		name: 'Charlie',
		comment: 'Great value for money. Delivery was super fast!',
		rating: 5,
		product: 'Leather Recliner',
	},
	{
		name: 'Diana',
		comment: 'Loved the design and craftsmanship. Perfect for my home.',
		rating: 4,
		product: 'Bookshelf',
	},
	{
		name: 'Ethan',
		comment: 'Very sturdy and elegant. Worth every penny!',
		rating: 4.8,
		product: 'Glass Coffee Table',
	},
	{
		name: 'Fiona',
		comment: 'Excellent craftsmanship, and it fits perfectly in my space.',
		rating: 5,
		product: 'King Size Bed',
	},
];

const Reviews = () => (
	<section className='bg-white px-6 py-20 text-center sm:px-8'>
		<div className='mx-auto max-w-7xl'>
			<p className='text-xs font-bold uppercase tracking-[0.2em] text-primary'>Kind words from our community</p>
			<h2 className='mb-3 mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl'>
				What Our Customers Say
			</h2>
			<p className='mx-auto mb-10 max-w-xl text-base leading-7 text-slate-600'>
				Experiences shared by people who have welcomed Luxe into their homes.
			</p>
			<div className='grid gap-4 text-left md:grid-cols-2 lg:grid-cols-3'>
				{reviews.map((review) => (
					<article key={review.name} className='rounded-2xl border border-slate-200 bg-stone-50/60 p-6 transition-shadow hover:shadow-md'>
						<div className='flex items-center justify-between'>
							<div className='flex items-center gap-1 text-amber-500' role='img' aria-label={`${review.rating} out of 5 stars`}>
								{Array.from({ length: Math.floor(review.rating) }, (_, index) => (
									<FaStar key={index} aria-hidden='true' />
								))}
								{review.rating % 1 !== 0 && <FaStarHalfAlt aria-hidden='true' />}
							</div>
							<FaQuoteLeft className='h-4 w-4 text-primary/40' aria-hidden='true' />
						</div>
						<blockquote className='mt-4 text-sm leading-6 text-slate-700'>
							&ldquo;{review.comment}&rdquo;
						</blockquote>
						<div className='mt-5 border-t border-slate-200 pt-4'>
							<p className='font-semibold text-slate-900'>{review.name}</p>
							<p className='mt-1 text-xs text-slate-500'>Purchased: {review.product}</p>
						</div>
					</article>
				))}
			</div>
		</div>
	</section>
);

export default Reviews;
