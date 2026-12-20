'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Search, SearchX } from 'lucide-react';
import { blogsData as blogs } from '@/src/data/BlogData';

const categories = ['All', ...new Set(blogs.map((blog) => blog.category))];

const getReadTime = (text: string) =>
	`${Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 220))} min read`;

const BlogContainer = () => {
	const [selectedCategory, setSelectedCategory] = useState('All');
	const [searchTerm, setSearchTerm] = useState('');

	const filteredBlogs = useMemo(() => {
		const normalizedSearch = searchTerm.trim().toLowerCase();
		return blogs.filter((blog) => {
			const matchesCategory =
				selectedCategory === 'All' || blog.category === selectedCategory;
			const matchesSearch =
				!normalizedSearch ||
				`${blog.title} ${blog.description} ${blog.category}`
					.toLowerCase()
					.includes(normalizedSearch);
			return matchesCategory && matchesSearch;
		});
	}, [searchTerm, selectedCategory]);

	const featuredBlog = filteredBlogs[0];
	const otherBlogs = filteredBlogs.slice(1);

	return (
		<div className='bg-stone-50'>
			<section className='relative isolate overflow-hidden bg-slate-950 text-white'>
				<Image
					src='/home/banner2.png'
					alt=''
					fill
					priority
					sizes='100vw'
					className='-z-20 object-cover'
				/>
				<div className='absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/85 via-slate-950/65 to-slate-950/20' />
				<div className='mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10'>
					<p className='text-xs font-bold uppercase tracking-[0.22em] text-rose-200'>
						The Luxe Journal
					</p>
					<h1 className='mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl'>
						Ideas for a home that feels like you.
					</h1>
					<p className='mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg'>
						Explore thoughtful advice, design inspiration, and practical guides
						for creating spaces you love.
					</p>
				</div>
			</section>

			<section className='mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8'>
				<div className='flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between'>
					<div>
						<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Read, discover, create</p>
						<h2 className='mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl'>
							Latest articles
						</h2>
						<p className='mt-2 text-sm text-slate-500' aria-live='polite'>
							{filteredBlogs.length} {filteredBlogs.length === 1 ? 'article' : 'articles'}
							{selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
						</p>
					</div>

					<div className='relative w-full lg:max-w-sm'>
						<label htmlFor='blog-search' className='sr-only'>Search articles</label>
						<Search className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400' aria-hidden='true' />
						<input
							id='blog-search'
							type='search'
							value={searchTerm}
							onChange={(event) => setSearchTerm(event.target.value)}
							placeholder='Search articles...'
							className='h-11 w-full rounded-md border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10'
						/>
					</div>
				</div>

				<div className='mt-7 flex gap-2 overflow-x-auto pb-2' aria-label='Filter articles by category'>
					{categories.map((category) => (
						<button
							type='button'
							key={category}
							onClick={() => setSelectedCategory(category)}
							aria-pressed={selectedCategory === category}
							className={`shrink-0 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
								selectedCategory === category
									? 'bg-primary text-white shadow-sm'
									: 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950'
							}`}
						>
							{category}
						</button>
					))}
				</div>

				{featuredBlog ? (
					<>
						<article className='mt-7 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2'>
							<Link
								href={featuredBlog.link}
								className='group relative block aspect-[16/10] min-h-56 overflow-hidden bg-stone-100 md:aspect-auto'
								aria-label={`Read ${featuredBlog.title}`}
							>
								<Image
									src={featuredBlog.image}
									alt={featuredBlog.title}
									fill
									priority
									quality={78}
									sizes='(max-width: 768px) 100vw, 50vw'
									className='object-cover transition-transform duration-500 group-hover:scale-[1.03]'
								/>
							</Link>
							<div className='flex flex-col justify-center p-6 sm:p-9'>
								<div className='flex flex-wrap items-center gap-3 text-xs font-semibold'>
									<span className='rounded-md bg-rose-50 px-2.5 py-1 text-primary'>{featuredBlog.category}</span>
									<time className='text-slate-500'>{featuredBlog.date}</time>
									<span className='inline-flex items-center gap-1 text-slate-500'>
										<BookOpen className='h-3.5 w-3.5' aria-hidden='true' />
										{getReadTime(featuredBlog.description)}
									</span>
								</div>
								<h3 className='mt-4 text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl'>
									<Link href={featuredBlog.link} className='transition-colors hover:text-primary'>
										{featuredBlog.title}
									</Link>
								</h3>
								<p className='mt-3 line-clamp-3 text-sm leading-6 text-slate-600 sm:text-base'>
									{featuredBlog.description}
								</p>
								<Link
									href={featuredBlog.link}
									className='mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-slate-900'
								>
									Read the article <ArrowRight className='h-4 w-4' aria-hidden='true' />
								</Link>
							</div>
						</article>

						{otherBlogs.length > 0 && (
							<div className='mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
								{otherBlogs.map((blog) => (
									<article
										key={blog.id}
										className='group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg'
									>
										<Link
											href={blog.link}
											className='relative block aspect-[16/10] overflow-hidden bg-stone-100'
											aria-label={`Read ${blog.title}`}
										>
											<Image
												src={blog.image}
												alt={blog.title}
												fill
												quality={75}
												sizes='(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'
												className='object-cover transition-transform duration-500 group-hover:scale-[1.04]'
											/>
										</Link>
										<div className='flex flex-1 flex-col p-5'>
											<div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500'>
												<span className='text-primary'>{blog.category}</span>
												<time>{blog.date}</time>
											</div>
											<h3 className='mt-3 line-clamp-2 text-lg font-bold leading-snug text-slate-950'>
												<Link href={blog.link} className='transition-colors hover:text-primary'>
													{blog.title}
												</Link>
											</h3>
											<p className='mt-2 line-clamp-3 text-sm leading-6 text-slate-600'>
												{blog.description}
											</p>
											<Link
												href={blog.link}
												className='mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-primary transition-colors hover:text-slate-900'
											>
												Read article <ArrowRight className='h-4 w-4' aria-hidden='true' />
											</Link>
										</div>
									</article>
								))}
							</div>
						)}
					</>
				) : (
					<div className='mt-8 flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 text-center'>
						<SearchX className='h-9 w-9 text-slate-400' aria-hidden='true' />
						<h3 className='mt-4 text-lg font-bold text-slate-900'>No articles found</h3>
						<p className='mt-2 text-sm text-slate-500'>Try another search or choose a different category.</p>
						<button
							type='button'
							onClick={() => {
								setSearchTerm('');
								setSelectedCategory('All');
							}}
							className='mt-4 rounded-md px-4 py-2 text-sm font-semibold text-primary hover:bg-rose-50'
						>
							Clear filters
						</button>
					</div>
				)}
			</section>
		</div>
	);
};

export default BlogContainer;
