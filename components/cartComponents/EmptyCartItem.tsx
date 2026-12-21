import Link from 'next/link';
import { ArrowRight, ShoppingBag } from 'lucide-react';

const EmptyCartItem = ({ isAuthenticated }: { isAuthenticated: boolean }) => (
	<section
		className='mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-14 text-center'
		aria-labelledby='empty-cart-title'
	>
		<div className='flex h-20 w-20 items-center justify-center rounded-3xl bg-rose-50 text-primary'>
			<ShoppingBag className='h-9 w-9' aria-hidden='true' />
		</div>
		<p className='mt-6 text-xs font-bold uppercase tracking-[0.18em] text-primary'>Shopping cart</p>
		<h1 id='empty-cart-title' className='mt-2 text-3xl font-bold tracking-tight text-slate-950'>
			{isAuthenticated ? 'Your cart is waiting for something special' : 'Sign in to view your cart'}
		</h1>
		<p className='mt-3 max-w-lg text-sm leading-6 text-slate-600'>
			{isAuthenticated
				? 'Explore the collection and add pieces you love. They’ll be ready for you here when you are.'
				: 'Your saved cart is connected to your account. Sign in to pick up where you left off.'}
		</p>
		<Link
			href={isAuthenticated ? '/products' : '/login'}
			className='mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-custom-1'
		>
			{isAuthenticated ? 'Explore furniture' : 'Sign in'}
			<ArrowRight className='h-4 w-4' aria-hidden='true' />
		</Link>
	</section>
);

export default EmptyCartItem;
