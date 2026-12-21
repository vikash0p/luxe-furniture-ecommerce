'use client';
import {
	Mail,
	Phone,
	Heart,
	ShoppingCart,
	User,
	ChevronDown,
} from 'lucide-react';
import { Link } from 'next-view-transitions';
import { useAppSelector } from '@/reducer/hooks';
import { RootState } from '@/reducer/store';
import LogoutButton from '../reusableComponents/LogoutButton';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useGetCartQuery } from '@/reducer/features/cart/cartApi';
import { useGetWishlistQuery } from '@/reducer/features/wishlist/wishlistApi';
import LocationComponent from '../globalComponent/LocationComponent';
import PriceComponent from '../globalComponent/PriceComponent';

const Header: React.FC = () => {
	const user = useAppSelector((state: RootState) => state.auth.user);
	const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

	const { data } = useGetCartQuery(user?._id ?? '', { skip: !user });
	const { data: wishlist } = useGetWishlistQuery(user?._id ?? '', { skip: !user });

	const wishlistCount = wishlist?.items?.length || 0;

	const cartCount = data?.items?.length || 0;

	return (
		<header
			className='relative z-1000 h-11 border-b border-white/10 bg-slate-950 shadow-sm hidden lg:block'
		>
			<div className='flex justify-between items-center max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8'>
				{/* Left Section: Contact Information */}
				<div className='hidden lg:flex items-center space-x-6'>
					<div className='flex items-center space-x-2 group'>
						<Mail className='h-4 w-4 text-purple-200' aria-hidden='true' />
						<a
							href='mailto:Vikash752200@gmail.com'
							className='text-sm font-medium text-purple-100 hover:text-white transition-colors duration-200'
							aria-label='Contact us via email'
						>
							Vikash752200@gmail.com
						</a>
					</div>

					<div className='flex items-center space-x-2'>
						<Phone className='h-4 w-4 text-purple-200' aria-hidden='true' />
						<a
							href='tel:+918448925560'
							className='text-sm font-medium text-purple-100 hover:text-white transition-colors duration-200'
							aria-label='Contact us via phone'
						>
							+91 844 892 5560
						</a>
					</div>
				</div>

				{/* Right Section: User Controls */}
				<div className='flex items-center space-x-6'>
					<LocationComponent />
					<PriceComponent />

					<div className='hidden lg:flex items-center space-x-4'>
						{/* User Menu */}
						<div
							className='relative'
							onMouseEnter={() => setIsUserMenuOpen(true)}
							onMouseLeave={() => setIsUserMenuOpen(false)}
							onKeyDown={(event) => {
								if (event.key === 'Escape') {
									setIsUserMenuOpen(false);
								}
							}}
							onBlur={(event) => {
								if (!event.currentTarget.contains(event.relatedTarget)) {
									setIsUserMenuOpen(false);
								}
							}}
						>
							{user ? (
								<>
									<button
										type='button'
										className='flex items-center space-x-1 rounded-md text-purple-100 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300'
										aria-haspopup='menu'
										aria-expanded={isUserMenuOpen}
										aria-controls='user-account-menu'
										onClick={() => setIsUserMenuOpen(true)}
									>
										<User className='h-4 w-4' />
										<span className='text-sm font-medium max-w-[120px] truncate'>
											{user?.name}
										</span>
										<ChevronDown
											className={cn(
												'h-4 w-4 transition-transform',
												isUserMenuOpen && 'rotate-180'
											)}
										/>
									</button>

									{/* Dropdown Menu */}
									{isUserMenuOpen && (
										<div className='absolute right-0 top-full z-50 w-56 pt-2'>
											<div
												id='user-account-menu'
												role='menu'
												aria-label='Account menu'
												className='space-y-1 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-xl shadow-slate-950/15'
											>
												<Link
													href='/user'
													className='flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-violet-50 hover:text-violet-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500'
													role='menuitem'
													onClick={() => setIsUserMenuOpen(false)}
												>
													<User className='mr-2 h-4 w-4' />
													Profile
												</Link>
												<Link
													href='/wishlist'
													className='flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-violet-50 hover:text-violet-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500'
													role='menuitem'
													onClick={() => setIsUserMenuOpen(false)}
												>
													<Heart className='mr-2 h-4 w-4' />
													Wishlist
													{wishlistCount > 0 && (
														<span className='ml-auto bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full'>
															{wishlistCount}
														</span>
													)}
												</Link>
												<Link
													href='/cart'
													className='flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-violet-50 hover:text-violet-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500'
													role='menuitem'
													onClick={() => setIsUserMenuOpen(false)}
												>
													<ShoppingCart className='mr-2 h-4 w-4' />
													<span>Cart</span>
													{cartCount > 0 && (
														<span className='ml-auto bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full'>
															{cartCount}
														</span>
													)}
												</Link>
												<div className='my-1 border-t border-slate-100' />
												<LogoutButton className='w-full rounded-md px-3 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-60' />
											</div>
										</div>
									)}
								</>
							) : (
								<Link
									href='/login'
									className='flex items-center space-x-1 text-purple-100 hover:text-white transition-colors duration-200'
									aria-label='Login or register'
								>
									<User className='h-4 w-4' />
									<span className='text-sm font-medium'>Login</span>
								</Link>
							)}
						</div>

						{/* Quick Action Icons */}
						<div className='flex items-center space-x-3'>
							<Link
								href='/wishlist'
								className='p-1.5 text-purple-100 hover:text-white relative transition-colors'
								aria-label='View wishlist'
							>
								<Heart className='h-5 w-5' />
								{wishlistCount > 0 && (
									<span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs h-4 w-4 rounded-full flex items-center justify-center'>
										{wishlistCount}
									</span>
								)}
							</Link>

							<Link
								href='/cart'
								className='p-1.5 text-purple-100 hover:text-white relative transition-colors'
								aria-label='View shopping cart'
							>
								<ShoppingCart className='h-5 w-5' />
								{cartCount > 0 && (
									<span className='absolute -top-1 -right-1 bg-purple-500 text-white text-xs h-4 w-4 rounded-full flex items-center justify-center'>
										{cartCount}
									</span>
								)}
							</Link>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;
