import Image from 'next/image';
import { FaLeaf, FaRecycle, FaTree, FaHandHoldingHeart } from 'react-icons/fa';

const sustainabilityFeatures = [
	{
		icon: <FaLeaf className='h-5 w-5' aria-hidden='true' />,
		title: 'Responsible materials',
		description: 'Thoughtful material choices that are kinder to the environment.',
	},
	{
		icon: <FaRecycle className='h-5 w-5' aria-hidden='true' />,
		title: 'Less waste',
		description: 'We look for ways to reuse materials throughout production.',
	},
	{
		icon: <FaTree className='h-5 w-5' aria-hidden='true' />,
		title: 'A greener future',
		description: 'We support practices that help protect natural resources.',
	},
	{
		icon: <FaHandHoldingHeart className='h-5 w-5' aria-hidden='true' />,
		title: 'Ethical practices',
		description: 'Respectful partnerships and safer working environments.',
	},
];

const Sustainability = () => (
	<section id='sustainability' className='scroll-mt-24 bg-gradient-to-b from-emerald-50/60 to-white px-6 py-20 sm:px-8'>
		<div className='mx-auto max-w-7xl'>
			<div className='mx-auto mb-12 max-w-2xl text-center'>
				<p className='text-xs font-bold uppercase tracking-[0.2em] text-emerald-700'>Better choices, lasting design</p>
				<h2 className='mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl'>
					Designed with a lighter footprint
				</h2>
				<p className='mt-4 text-base leading-7 text-slate-600'>
					We believe thoughtful design should consider the materials, people, and resources behind every piece.
				</p>
			</div>

			<div className='grid items-center gap-8 lg:grid-cols-2 lg:gap-12'>
				<div className='relative aspect-[4/3] overflow-hidden rounded-3xl bg-emerald-100 shadow-sm'>
					<Image
						src='https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=75'
						alt='Wind turbines surrounded by green landscape'
						fill
						sizes='(max-width: 1024px) 100vw, 50vw'
						quality={75}
						className='object-cover'
					/>
				</div>

				<div className='grid gap-4 sm:grid-cols-2'>
					{sustainabilityFeatures.map((feature) => (
						<article key={feature.title} className='rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md sm:p-6'>
							<div className='mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700'>
								{feature.icon}
							</div>
							<h3 className='font-semibold text-slate-900'>{feature.title}</h3>
							<p className='mt-2 text-sm leading-6 text-slate-600'>{feature.description}</p>
						</article>
					))}
				</div>
			</div>

			<div className='mt-10 rounded-3xl bg-slate-950 px-6 py-8 text-white sm:px-10'>
				<div className='mx-auto max-w-4xl text-center'>
					<h3 className='text-xl font-bold sm:text-2xl'>Our ongoing commitments</h3>
					<div className='mt-6 grid gap-6 sm:grid-cols-3'>
						<div>
							<p className='text-sm font-semibold text-emerald-200'>Responsible sourcing</p>
							<p className='mt-1 text-sm text-white/70'>Materials chosen with care</p>
						</div>
						<div>
							<p className='text-sm font-semibold text-emerald-200'>Waste reduction</p>
							<p className='mt-1 text-sm text-white/70'>Making more from less</p>
						</div>
						<div>
							<p className='text-sm font-semibold text-emerald-200'>Built to last</p>
							<p className='mt-1 text-sm text-white/70'>Quality over quick replacement</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
);

export default Sustainability;
