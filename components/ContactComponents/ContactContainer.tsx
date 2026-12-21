import Image from 'next/image';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { FAQSection } from './FAQSection';
import { ContactForm } from './ContactForm';
import { ContactInfo } from './ContactInfo';

const ContactContainer = () => (
	<div className='bg-stone-50'>
		<section className='relative isolate flex min-h-[360px] items-center overflow-hidden bg-slate-950 text-white sm:min-h-[420px]'>
			<Image
				src='/home/banner2.png'
				alt=''
				fill
				priority
				sizes='100vw'
				className='-z-20 object-cover'
			/>
			<div className='absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/25' />
			<div className='mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10'>
				<div className='max-w-3xl'>
					<p className='text-xs font-bold uppercase tracking-[0.22em] text-rose-200'>
						We’re here to help
					</p>
					<h1 className='mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl'>
						Let’s make room for what matters.
					</h1>
					<p className='mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg'>
						Questions about a piece, an order, or finding the right fit for
						your home? Our team is ready to help.
					</p>
					<div className='mt-8 flex flex-wrap gap-3'>
						<a
							href='#contact-form'
							className='inline-flex h-12 items-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-custom-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
						>
							Send us a message <ArrowDown className='h-4 w-4' aria-hidden='true' />
						</a>
						<a
							href='tel:+919876543210'
							className='inline-flex h-12 items-center rounded-md border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
						>
							Call +91 98765 43210
						</a>
					</div>
				</div>
			</div>
		</section>

		<section className='mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.4fr_.8fr] lg:px-8'>
			<div id='contact-form' className='scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10'>
				<div className='mb-7'>
					<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Get in touch</p>
					<h2 className='mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl'>
						Tell us how we can help
					</h2>
					<p className='mt-2 text-sm leading-6 text-slate-600'>
						Share a few details and we’ll help you find the right next step.
					</p>
				</div>
				<ContactForm />
			</div>

			<aside className='space-y-6'>
				<ContactInfo />
				<div className='overflow-hidden rounded-3xl bg-slate-950 p-6 text-white sm:p-7'>
					<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-rose-200'>
						<MapPin className='h-5 w-5' aria-hidden='true' />
					</div>
					<p className='mt-5 text-xs font-bold uppercase tracking-[0.18em] text-rose-200'>Visit or explore</p>
					<h2 className='mt-2 text-xl font-bold'>Faridabad, Haryana</h2>
					<p className='mt-2 text-sm leading-6 text-white/70'>
						Find the Faridabad area on the map, or get in touch with us for
						location details.
					</p>
					<a
						href='https://maps.google.com/?q=Faridabad%2C+Haryana'
						target='_blank'
						rel='noopener noreferrer'
						className='mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-rose-200'
					>
						Open map <ArrowUpRight className='h-4 w-4' aria-hidden='true' />
					</a>
				</div>
			</aside>
		</section>

		<section className='mx-auto grid max-w-7xl gap-6 px-4 pb-12 sm:px-6 sm:pb-16 lg:grid-cols-2 lg:px-8'>
			<div className='rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8'>
				<FAQSection />
			</div>
			<div className='flex flex-col justify-center rounded-3xl bg-rose-50 p-6 sm:p-9'>
				<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>A little help goes a long way</p>
				<h2 className='mt-3 text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl'>
					Not sure where to start?
				</h2>
				<p className='mt-3 text-sm leading-6 text-slate-600'>
					Tell us about your room, the pieces you’re considering, or the
					question on your mind. We’ll point you in the right direction.
				</p>
				<a
					href='#contact-form'
					className='mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800'
				>
					Start a conversation <ArrowDown className='h-4 w-4' aria-hidden='true' />
				</a>
			</div>
		</section>
	</div>
);

export default ContactContainer;
