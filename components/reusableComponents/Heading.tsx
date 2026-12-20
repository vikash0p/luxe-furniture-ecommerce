'use client';
import React from 'react';
import { josefinSans } from '@/src/utils/fonts';
const Heading = ({ title }: { title: string }) => {
	return (
		<div className="mb-8 text-center">
			<h2
				className={`${josefinSans.className} text-3xl md:text-4xl font-bold tracking-tight text-slate-950`}
			>
				{title}
			</h2>
			<div className="mx-auto mt-3 h-1 w-12 rounded-full bg-primary" />
		</div>
	);
};

export default Heading;
