'use client';

import React, { useState } from 'react';
import { Link } from 'next-view-transitions';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';

import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';
import { useRegisterMutation } from '@/reducer/features/auth/authApi';
import ReusableInputField from './ReusableInputField';

const RegisterForm: React.FC = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		password: '',
	});

	const [showPassword, setShowPassword] = useState(false);

	const router = useRouter();
	const [register, { isLoading, isError }] = useRegisterMutation();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		// Basic client-side validation
		if (
			!formData.name ||
			!formData.email ||
			!formData.phone ||
			!formData.password
		) {
			ToastError('All fields are required!');
			return;
		}

		try {
			const response = await register(formData).unwrap();

			if (response.success === true) {
				ToastSuccess('Registration successful!');
				router.push('/login');
			}
		} catch (error: unknown) {
			console.error('Registration error:', error);
			ToastError('Registration failed. Please try again.');
		}
	};

	return (
		<section className='w-full max-w-5xl overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl shadow-stone-900/5'>
			<div className='grid md:grid-cols-[0.9fr_1.1fr]'>

				{/* Left Section */}
				<div className='relative flex min-h-56 flex-col justify-between overflow-hidden bg-stone-900 p-8 text-white sm:p-10 md:min-h-[38rem]'>
					<div
						aria-hidden='true'
						className='absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10'
					/>
					<div
						aria-hidden='true'
						className='absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10'
					/>

					<p className='relative text-sm font-semibold uppercase tracking-[0.28em] text-rose-200'>
						Luxe Furniture
					</p>

					<div className='relative max-w-sm py-8'>
						<p className='mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-stone-300'>
							A space of your own
						</p>

						<p className='font-serif text-4xl leading-tight sm:text-5xl'>
							Find your feel for home.
						</p>

						<p className='mt-5 max-w-xs leading-7 text-stone-300'>
							Create an account to make your furniture journey a little more personal.
						</p>
					</div>

					<p className='relative text-sm text-stone-400'>
						Considered design. Made for living.
					</p>
				</div>

				{/* Right Section */}
				<div className='p-6 sm:p-10 md:p-12'>
					<div className='mb-8'>
						<p className='mb-2 text-sm font-medium text-rose-800'>
							Join our community
						</p>

						<h1 className='font-serif text-3xl text-stone-900 sm:text-4xl'>
							Create your account
						</h1>

						<p className='mt-3 text-sm leading-6 text-stone-600'>
							A few details are all we need to get started.
						</p>
					</div>

					{/* Error Message */}
					{isError && (
						<p
							role='alert'
							className='mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800'
						>
							We couldn’t create your account. Please check your details and try again.
						</p>
					)}

					<form
						onSubmit={handleSubmit}
						className='space-y-5'
						aria-busy={isLoading}
					>
						{/* Full Name */}
						<ReusableInputField
							name='name'
							id='name'
							type='text'
							label='Full name'
							autoComplete='name'
							value={formData.name}
							onChange={handleChange}
						/>

						{/* Email */}
						<ReusableInputField
							name='email'
							id='email'
							type='email'
							label='Email address'
							autoComplete='email'
							value={formData.email}
							onChange={handleChange}
						/>

						{/* Phone */}
						<ReusableInputField
							name='phone'
							id='phone'
							type='tel'
							label='Phone number'
							autoComplete='tel'
							inputMode='tel'
							value={formData.phone}
							onChange={handleChange}
						/>

						{/* Password with Show / Hide */}
						<div className='relative'>
							<ReusableInputField
								name='password'
								id='password'
								type={showPassword ? 'text' : 'password'}
								label='Password'
								autoComplete='new-password'
								value={formData.password}
								onChange={handleChange}
							/>

							<button
								type='button'
								onClick={() =>
									setShowPassword((prev) => !prev)
								}
								className='absolute right-3 top-[38px] flex items-center justify-center rounded-md p-2 text-stone-500 transition-colors hover:text-rose-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900'
								aria-label={
									showPassword
										? 'Hide password'
										: 'Show password'
								}
								aria-pressed={showPassword}
							>
								{showPassword ? (
									<EyeOff size={20} aria-hidden='true' />
								) : (
									<Eye size={20} aria-hidden='true' />
								)}
							</button>
						</div>

						{/* Submit Button */}
						<button
							type='submit'
							className='flex w-full items-center justify-center rounded-xl bg-rose-900 px-5 py-3.5 font-semibold text-white transition-colors hover:bg-rose-950 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900'
							disabled={isLoading}
							aria-busy={isLoading}
						>
							{isLoading ? 'Creating account…' : 'Create account'}
						</button>

						{isLoading && (
							<p
								role='status'
								className='text-center text-sm text-stone-600'
							>
								Creating your account…
							</p>
						)}
					</form>

					{/* Login Link */}
					<p className='mt-7 text-center text-sm text-stone-600'>
						Already have an account?{' '}
						<Link
							href='/login'
							className='font-semibold text-rose-900 underline-offset-4 hover:underline'
						>
							Sign in
						</Link>
					</p>
				</div>
			</div>
		</section>
	);
};

export default RegisterForm;
