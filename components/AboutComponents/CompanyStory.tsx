import Link from 'next/link';
import { FaSeedling, FaAward, FaUsers, FaHeart } from 'react-icons/fa';

const CompanyStory = () => {
	return (
		<section className='bg-white px-6 py-20 sm:px-8'>
			<div className='mx-auto max-w-7xl'>
				{/* Heading */}
				<h2 className='mb-12 text-center text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl'>
					Our <span className='text-primary'>Story</span>
				</h2>

				{/* Content */}
				<div className='grid items-start gap-12 md:grid-cols-2'>
					{/* Left Column: Story */}
					<div className='space-y-6'>
						<p className='text-base leading-8 text-slate-600 sm:text-lg'>
							Founded in 2000, our company began as a small workshop with a
							passion for creating timeless furniture. Over the years, we have
							grown into a global brand, dedicated to delivering high-quality,
							handcrafted furniture designed for comfort and style.
						</p>
						<p className='text-base leading-8 text-slate-600 sm:text-lg'>
							Our mission is to blend traditional craftsmanship with modern
							design, ensuring every piece we create is both functional and
							beautiful. We believe in sustainability and source our materials
							responsibly to minimize our environmental impact.
						</p>
						<Link href='#sustainability' className='inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-custom-1'>
							Our sustainability approach
						</Link>
					</div>

					{/* Right Column: Milestones */}
					<div className='grid gap-6 sm:grid-cols-2'>
						{/* Milestone 1 */}
						<div className='flex items-start gap-4 rounded-2xl border border-slate-200 bg-stone-50/70 p-5'>
							<div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
								<FaSeedling className='text-xl' aria-hidden='true' />
							</div>
							<div>
								<h3 className='font-semibold text-slate-900'>Sustainable Practices</h3>
								<p className='mt-1 text-sm leading-6 text-slate-600'>
									We use eco-friendly materials and processes to reduce our
									carbon footprint.
								</p>
							</div>
						</div>

						{/* Milestone 2 */}
						<div className='flex items-start gap-4 rounded-2xl border border-slate-200 bg-stone-50/70 p-5'>
							<div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
								<FaAward className='text-xl' aria-hidden='true' />
							</div>
							<div>
								<h3 className='font-semibold text-slate-900'>Award-Winning Designs</h3>
								<p className='mt-1 text-sm leading-6 text-slate-600'>
									Our furniture has been recognized globally for its innovation
									and quality.
								</p>
							</div>
						</div>

						{/* Milestone 3 */}
						<div className='flex items-start gap-4 rounded-2xl border border-slate-200 bg-stone-50/70 p-5'>
							<div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
								<FaUsers className='text-xl' aria-hidden='true' />
							</div>
							<div>
								<h3 className='font-semibold text-slate-900'>Happy Customers</h3>
								<p className='mt-1 text-sm leading-6 text-slate-600'>
									Over 100,000 satisfied customers trust us for their home and
									office needs.
								</p>
							</div>
						</div>

						{/* Milestone 4 */}
						<div className='flex items-start gap-4 rounded-2xl border border-slate-200 bg-stone-50/70 p-5'>
							<div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
								<FaHeart className='text-xl' aria-hidden='true' />
							</div>
							<div>
								<h3 className='font-semibold text-slate-900'>Crafted with Love</h3>
								<p className='mt-1 text-sm leading-6 text-slate-600'>
									Every piece is made with care and attention to detail.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default CompanyStory;
