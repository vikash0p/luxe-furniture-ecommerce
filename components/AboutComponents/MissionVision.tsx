const MissionVision = () => {
	return (
		<section className='bg-stone-50 px-6 py-20 sm:px-8'>
			<div className='mx-auto max-w-7xl text-center'>
				<p className='text-xs font-bold uppercase tracking-[0.2em] text-primary'>What guides us</p>
				<h2 className='mb-10 mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl'>
					Our Mission & Vision
				</h2>

				<div className='grid grid-cols-1 gap-5 text-left md:grid-cols-2'>
					{/* Mission Card */}
					<div className='rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-9'>
						<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10'>
							<svg
								className='h-7 w-7 text-primary'
								aria-hidden='true'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
								xmlns='http://www.w3.org/2000/svg'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth='2'
									d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
								></path>
							</svg>
						</div>
						<h3 className='mt-5 text-xl font-bold text-slate-900'>
							Our Mission
						</h3>
						<p className='mt-3 text-base leading-7 text-slate-600'>
							Our mission is to create elegant, durable, and sustainable
							furniture that enhances every home. We strive to deliver
							exceptional quality and design that inspires and enriches the
							lives of our customers.
						</p>
					</div>

					{/* Vision Card */}
					<div className='rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-9'>
						<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10'>
							<svg
								className='h-7 w-7 text-primary'
								aria-hidden='true'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
								xmlns='http://www.w3.org/2000/svg'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth='2'
									d='M13 10V3L4 14h7v7l9-11h-7z'
								></path>
							</svg>
						</div>
						<h3 className='mt-5 text-xl font-bold text-slate-900'>
							Our Vision
						</h3>
						<p className='mt-3 text-base leading-7 text-slate-600'>
							Our vision is to become a global leader in sustainable furniture
							design, setting new standards for innovation, quality, and
							environmental responsibility. We aim to create a world where every
							home is a reflection of timeless beauty and conscious living.
						</p>
					</div>
				</div>

				{/* Additional Information */}
				<div className='mx-auto mt-10 max-w-3xl'>
					<p className='text-base leading-7 text-slate-600'>
						At our core, we believe in the power of design to transform spaces
						and lives. Join us on our journey to create a better future, one
						piece of furniture at a time.
					</p>
				</div>
			</div>
		</section>
	);
};

export default MissionVision;
