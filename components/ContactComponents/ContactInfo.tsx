import { Mail, MapPin, Phone } from 'lucide-react';

const contactOptions = [
	{
		label: 'Call our team',
		value: '+91 98765 43210',
		href: 'tel:+919876543210',
		icon: Phone,
	},
	{
		label: 'Email us',
		value: 'contact@luxefurniturefaridabad.com',
		href: 'mailto:contact@luxefurniturefaridabad.com',
		icon: Mail,
	},
];

export const ContactInfo = () => (
	<section className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7' aria-labelledby='contact-details-heading'>
		<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Contact details</p>
		<h2 id='contact-details-heading' className='mt-2 text-xl font-bold tracking-tight text-slate-950'>
			We’d love to hear from you
		</h2>
		<div className='mt-6 space-y-3'>
			{contactOptions.map(({ label, value, href, icon: Icon }) => (
				<a
					key={label}
					href={href}
					className='group flex items-start gap-4 rounded-2xl border border-slate-100 p-4 transition-colors hover:border-rose-100 hover:bg-rose-50/50'
				>
					<span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-primary transition-colors group-hover:bg-white'>
						<Icon className='h-4 w-4' aria-hidden='true' />
					</span>
					<span className='min-w-0'>
						<span className='block text-xs font-medium text-slate-500'>{label}</span>
						<span className='mt-1 block break-words text-sm font-semibold text-slate-900'>
							{value}
						</span>
					</span>
				</a>
			))}
			<div className='flex items-start gap-4 rounded-2xl border border-slate-100 p-4'>
				<span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-primary'>
					<MapPin className='h-4 w-4' aria-hidden='true' />
				</span>
				<span>
					<span className='block text-xs font-medium text-slate-500'>Our area</span>
					<span className='mt-1 block text-sm font-semibold text-slate-900'>
						Faridabad, Haryana
					</span>
				</span>
			</div>
		</div>
	</section>
);
