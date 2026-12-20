import {
	FaCheckCircle,
	FaLeaf,
	FaHandsHelping,
	FaTruck,
	FaHeadset,
} from 'react-icons/fa';

const WhyChooseUs = () => {
	return (
		<section className='bg-white px-6 py-20 sm:px-8'>
			<div className='mx-auto max-w-7xl text-center'>
				<p className='text-xs font-bold uppercase tracking-[0.2em] text-primary'>The Luxe difference</p>
				<h2 className='mb-10 mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl'>
					Why Choose Us?
				</h2>

				<div className='grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3'>
					{/* Premium Quality */}
					<div className='rounded-2xl border border-slate-200 bg-stone-50/60 p-6 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-7'>
						<div className='text-primary'>
							<FaCheckCircle className='h-8 w-8' aria-hidden='true' />
						</div>
						<h3 className='mt-5 text-lg font-bold text-slate-900'>
							Premium Quality
						</h3>
						<p className='mt-2 text-sm leading-6 text-slate-600'>
							We use only the finest materials and craftsmanship to ensure our
							furniture is durable, stylish, and built to last.
						</p>
					</div>

					{/* Eco-Friendly Materials */}
					<div className='rounded-2xl border border-slate-200 bg-stone-50/60 p-6 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-7'>
						<div className='text-primary'>
							<FaLeaf className='h-8 w-8' aria-hidden='true' />
						</div>
						<h3 className='mt-5 text-lg font-bold text-slate-900'>
							Eco-Friendly Materials
						</h3>
						<p className='mt-2 text-sm leading-6 text-slate-600'>
							Our furniture is made from sustainable, eco-friendly materials,
							helping you reduce your carbon footprint.
						</p>
					</div>

					{/* Handmade with Love */}
					<div className='rounded-2xl border border-slate-200 bg-stone-50/60 p-6 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-7'>
						<div className='text-primary'>
							<FaHandsHelping className='h-8 w-8' aria-hidden='true' />
						</div>
						<h3 className='mt-5 text-lg font-bold text-slate-900'>
							Handmade with Love
						</h3>
						<p className='mt-2 text-sm leading-6 text-slate-600'>
							Each piece is carefully crafted by skilled artisans, ensuring
							attention to detail and a personal touch.
						</p>
					</div>

					{/* Fast Delivery */}
					<div className='rounded-2xl border border-slate-200 bg-stone-50/60 p-6 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-7'>
						<div className='text-primary'>
							<FaTruck className='h-8 w-8' aria-hidden='true' />
						</div>
						<h3 className='mt-5 text-lg font-bold text-slate-900'>
							Fast Delivery
						</h3>
						<p className='mt-2 text-sm leading-6 text-slate-600'>
							We offer fast and reliable delivery services to ensure your
							furniture arrives on time and in perfect condition.
						</p>
					</div>

					{/* Excellent Customer Support */}
					<div className='rounded-2xl border border-slate-200 bg-stone-50/60 p-6 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-7'>
						<div className='text-primary'>
							<FaHeadset className='h-8 w-8' aria-hidden='true' />
						</div>
						<h3 className='mt-5 text-lg font-bold text-slate-900'>
							Excellent Customer Support
						</h3>
						<p className='mt-2 text-sm leading-6 text-slate-600'>
							Our dedicated support team is available 24/7 to assist you with
							any questions or concerns.
						</p>
					</div>

					{/* Affordable Pricing */}
					<div className='rounded-2xl border border-slate-200 bg-stone-50/60 p-6 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-7'>
						<div className='text-primary'>
							<FaCheckCircle className='h-8 w-8' aria-hidden='true' />
						</div>
						<h3 className='mt-5 text-lg font-bold text-slate-900'>
							Affordable Pricing
						</h3>
						<p className='mt-2 text-sm leading-6 text-slate-600'>
							We offer high-quality furniture at competitive prices, making
							luxury accessible to everyone.
						</p>
					</div>
				</div>

				{/* Additional Information */}
				<div className='mx-auto mt-10 max-w-3xl'>
					<p className='text-base leading-7 text-slate-600'>
						At our core, we are committed to providing you with the best
						furniture shopping experience. From premium quality to exceptional
						customer service, we’ve got you covered.
					</p>
				</div>
			</div>
		</section>
	);
};

export default WhyChooseUs;
