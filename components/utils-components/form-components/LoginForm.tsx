
'use client';

import React, { useState } from 'react';
import { Link } from 'next-view-transitions';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';

import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';
import { useLoginMutation } from '@/reducer/features/auth/authApi';
import ReusableInputField from './ReusableInputField';

const LoginForm: React.FC = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);

	const router = useRouter();
	const [login, { isLoading, isError }] = useLoginMutation();

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			const response = await login({ email, password }).unwrap();

			if (response.success) {
				ToastSuccess('Login Successfully');
				router.replace('/');
			}
		} catch (err: unknown) {
			console.error('Login error:', err);
			ToastError('Login Failed');
		}
	};

	return (
		<section className='w-full max-w-5xl overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl shadow-stone-900/5'>
			<div className='grid md:grid-cols-[0.9fr_1.1fr]'>
				{/* Left Section */}
				<div className='relative flex min-h-56 flex-col justify-between overflow-hidden bg-stone-900 p-8 text-white sm:p-10 md:min-h-[34rem]'>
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
							Welcome back
						</p>

						<p className='font-serif text-4xl leading-tight sm:text-5xl'>
							Make yourself at home.
						</p>

						<p className='mt-5 max-w-xs leading-7 text-stone-300'>
							Sign in to pick up where you left off and explore thoughtfully made pieces for your space.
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
							Your account
						</p>

						<h1 className='font-serif text-3xl text-stone-900 sm:text-4xl'>
							Sign in
						</h1>

						<p className='mt-3 text-sm leading-6 text-stone-600'>
							Enter your details to continue to your account.
						</p>
					</div>

					{/* Error Message */}
					{isError && (
						<p
							role='alert'
							className='mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800'
						>
							We couldn’t sign you in. Check your details and try again.
						</p>
					)}

					<form
						onSubmit={handleSubmit}
						className='space-y-5'
						aria-busy={isLoading}
					>
						{/* Email Field */}
						<ReusableInputField
							id='email'
							name='email'
							type='email'
							label='Email address'
							autoComplete='email'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>

						{/* Password Field */}
						<div className='relative'>
							<ReusableInputField
								id='password'
								name='password'
								type={showPassword ? 'text' : 'password'}
								label='Password'
								autoComplete='current-password'
								value={password}
								onChange={(e) => setPassword(e.target.value)}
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
								tabIndex={0}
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
							{isLoading ? 'Signing in…' : 'Sign in'}
						</button>

						{isLoading && (
							<p
								role='status'
								className='text-center text-sm text-stone-600'
							>
								Signing you in…
							</p>
						)}
					</form>

					{/* Register Link */}
					<p className='mt-7 text-center text-sm text-stone-600'>
						New to Luxe?{' '}
						<Link
							href='/register'
							className='font-semibold text-rose-900 underline-offset-4 hover:underline'
						>
							Create an account
						</Link>
					</p>
				</div>
			</div>
		</section>
	);
};

export default LoginForm;
