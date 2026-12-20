import Image from 'next/image';
import Link from 'next/link';

const AboutHero = () => (
	<section className='relative isolate flex min-h-[340px] items-center overflow-hidden bg-slate-950 text-white sm:min-h-[420px]'>
		<Image
			src='/home/banner2.png'
			alt=''
			fill
			priority
			sizes='100vw'
			className='-z-20 object-cover'
		/>
		<div className='absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/15' />
		<div className='mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-10'>
			<div className='max-w-2xl'>
				<p className='mb-4 text-xs font-bold uppercase tracking-[0.24em] text-white/75'>
					Thoughtfully made. Made to last.
				</p>
				<h1 className='text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl'>
					Spaces that feel like <span className='text-rose-200'>home.</span>
				</h1>
				<p className='mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg'>
					Discover the story, people, and craftsmanship behind Luxe Furniture.
				</p>
				<Link
					href='/products'
					className='mt-8 inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-custom-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
				>
					Explore our collection
				</Link>
			</div>
		</div>
	</section>
);

export default AboutHero;
