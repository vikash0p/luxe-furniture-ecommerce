import CheckoutAddress from './CheckoutAddress';
import CheckoutDetails from './CheckoutDetails';
import PaymentComponent from './CheckoutPayment';
import CheckoutTotal from './CheckoutTotal';

const CheckoutContainer = () => (
	<section className='mx-auto min-h-[65vh] max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8'>
		<header className='mb-8'>
			<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Almost yours</p>
			<h1 className='mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl'>
				Checkout
			</h1>
			<p className='mt-2 text-sm leading-6 text-slate-600'>
				Review your items, confirm delivery, and choose how to pay.
			</p>
			<ol className='mt-6 grid max-w-2xl grid-cols-3 gap-2 text-xs font-semibold sm:text-sm' aria-label='Checkout steps'>
				<li className='rounded-md bg-rose-50 px-3 py-2 text-center text-primary'>01&nbsp; Delivery</li>
				<li className='rounded-md bg-rose-50 px-3 py-2 text-center text-primary'>02&nbsp; Review</li>
				<li className='rounded-md bg-slate-100 px-3 py-2 text-center text-slate-600'>03&nbsp; Payment</li>
			</ol>
		</header>

		<div className='grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]'>
			<div className='min-w-0 space-y-6'>
				<section aria-labelledby='delivery-heading' className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6'>
					<div className='mb-4'>
						<p className='text-xs font-bold uppercase tracking-[0.15em] text-primary'>Step 1</p>
						<h2 id='delivery-heading' className='mt-1 text-lg font-bold text-slate-950'>Delivery address</h2>
					</div>
					<CheckoutAddress />
				</section>

				<section aria-labelledby='review-heading' className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6'>
					<div className='mb-4'>
						<p className='text-xs font-bold uppercase tracking-[0.15em] text-primary'>Step 2</p>
						<h2 id='review-heading' className='mt-1 text-lg font-bold text-slate-950'>Review your items</h2>
					</div>
					<CheckoutDetails />
				</section>

				<section aria-labelledby='payment-heading' className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6'>
					<div className='mb-4'>
						<p className='text-xs font-bold uppercase tracking-[0.15em] text-primary'>Step 3</p>
						<h2 id='payment-heading' className='mt-1 text-lg font-bold text-slate-950'>Payment</h2>
					</div>
					<PaymentComponent />
				</section>
			</div>

			<CheckoutTotal />
		</div>
	</section>
);

export default CheckoutContainer;
