import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

const benefits = [
	'Quality materials',
	'Timeless design',
	'Reliable delivery',
	'Carefully curated pieces',
];

const CTA = () => (
	<section className='px-4 pb-20 sm:px-8'>
		<div className='mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 px-6 py-14 text-white sm:px-12 sm:py-16'>
			<div className='mx-auto max-w-3xl text-center'>
				<p className='text-xs font-bold uppercase tracking-[0.22em] text-rose-200'>Make room for better living</p>
				<h2 className='mt-4 text-3xl font-bold tracking-tight sm:text-5xl'>
					Find the piece that feels like yours.
				</h2>
				<p className='mx-auto mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg'>
					Explore furniture created to bring comfort, character, and lasting style to your home.
				</p>
				<ul className='mx-auto mt-8 grid max-w-xl gap-3 text-left text-sm text-white/85 sm:grid-cols-2'>
					{benefits.map((benefit) => (
						<li key={benefit} className='flex items-center gap-2'>
							<Check className='h-4 w-4 shrink-0 text-rose-200' aria-hidden='true' />
							{benefit}
						</li>
					))}
				</ul>
				<Link
					href='/products'
					className='mt-9 inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 text-sm font-bold text-slate-950 transition hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
				>
					Shop the collection <ArrowRight className='h-4 w-4' aria-hidden='true' />
				</Link>
			</div>
		</div>
	</section>
);

export default CTA;
