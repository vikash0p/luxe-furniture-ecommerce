'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';

const CONTACT_EMAIL = 'contact@luxefurniturefaridabad.com';
const inputClassName =
	'mt-2 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/10';

export const ContactForm = () => {
	const [notice, setNotice] = useState('');

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const name = String(formData.get('name') ?? '').trim();
		const email = String(formData.get('email') ?? '').trim();
		const phone = String(formData.get('phone') ?? '').trim();
		const topic = String(formData.get('topic') ?? 'General question');
		const message = String(formData.get('message') ?? '').trim();

		const subject = encodeURIComponent(`Website inquiry: ${topic}`);
		const body = encodeURIComponent(
			`Name: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ''}\n\n${message}`
		);
		window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
		setNotice(
			'Your email app should open with your message. Review it there and send it to reach our team.'
		);
	};

	return (
		<form onSubmit={handleSubmit} className='space-y-5'>
			<div className='grid gap-5 sm:grid-cols-2'>
				<div>
					<label htmlFor='contact-name' className='text-sm font-semibold text-slate-800'>
						Your name <span className='text-primary' aria-hidden='true'>*</span>
					</label>
					<input
						id='contact-name'
						name='name'
						type='text'
						autoComplete='name'
						placeholder='e.g. Alex Morgan'
						required
						maxLength={100}
						className={inputClassName}
					/>
				</div>
				<div>
					<label htmlFor='contact-email' className='text-sm font-semibold text-slate-800'>
						Email address <span className='text-primary' aria-hidden='true'>*</span>
					</label>
					<input
						id='contact-email'
						name='email'
						type='email'
						autoComplete='email'
						placeholder='you@example.com'
						required
						maxLength={254}
						className={inputClassName}
					/>
				</div>
			</div>

			<div className='grid gap-5 sm:grid-cols-2'>
				<div>
					<label htmlFor='contact-phone' className='text-sm font-semibold text-slate-800'>
						Phone <span className='font-normal text-slate-500'>(optional)</span>
					</label>
					<input
						id='contact-phone'
						name='phone'
						type='tel'
						autoComplete='tel'
						placeholder='Your phone number'
						maxLength={30}
						className={inputClassName}
					/>
				</div>
				<div>
					<label htmlFor='contact-topic' className='text-sm font-semibold text-slate-800'>
						What can we help with?
					</label>
					<select id='contact-topic' name='topic' className={inputClassName} defaultValue='General question'>
						<option>General question</option>
						<option>Furniture consultation</option>
						<option>Product question</option>
						<option>Order support</option>
					</select>
				</div>
			</div>

			<div>
				<label htmlFor='contact-message' className='text-sm font-semibold text-slate-800'>
					Message <span className='text-primary' aria-hidden='true'>*</span>
				</label>
				<textarea
					id='contact-message'
					name='message'
					rows={5}
					required
					maxLength={2000}
					placeholder='Tell us a little about what you need...'
					className={`${inputClassName} min-h-36 resize-y`}
				/>
			</div>

			<div className='flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between'>
				<p className='max-w-sm text-xs leading-5 text-slate-500'>
					Submitting opens your email app so you can review and send your
					message. No message is sent automatically.
				</p>
				<button
					type='submit'
					className='inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-custom-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
				>
					<Mail className='h-4 w-4' aria-hidden='true' />
					Open email to send
					<ArrowUpRight className='h-4 w-4' aria-hidden='true' />
				</button>
			</div>
			<p role='status' aria-live='polite' className='min-h-5 text-sm text-slate-600'>
				{notice}
			</p>
		</form>
	);
};
