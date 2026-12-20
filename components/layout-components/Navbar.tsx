'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import useScrollActive from '@/src/hooks/useScrollActive.hook';
import useMediaQuery from '@/src/hooks/useMediaQuery.hooks';
import DesktopNavbar from "../desktop-components/DesktopNavbar";
import MobileNavbar from "../mobile-components/MobileNavbar";

const Navbar = () => {
	const path = usePathname();
	const scrollActive = useScrollActive(80);
	const matches = useMediaQuery('(max-width: 1024px)');

	const getLinkClass = (href: string) =>
		path === href
			? 'text-custom-1 font-semibold'
			: 'text-gray-700 hover:text-custom-1 transition-colors duration-200';

	return (
		<nav
			className={`w-full px-4 md:px-6 sticky top-0 transition-all duration-300 z-40 ${
				scrollActive
					? 'bg-white/95 shadow-[0_8px_30px_rgba(15,23,42,.08)] backdrop-blur-xl border-b border-slate-200/80 py-3'
					: 'bg-white/90 backdrop-blur-lg border-b border-slate-100 py-3'
			}`}
		>
			{!matches ? (
				<>
					<DesktopNavbar getLinkClass={getLinkClass} />
				</>
			) : (
				<>
					<MobileNavbar scrollActive={scrollActive} />
				</>
			)}
		</nav>
	);
};

export default Navbar;
