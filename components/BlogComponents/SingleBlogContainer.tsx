import { blogsData } from '@/src/data/BlogData';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays } from 'lucide-react';

type Props = {
	id: string;
};

const getReadTime = (text: string) =>
	`${Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 220))} min read`;

const SingleBlogContainer = ({ id }: Props) => {
	const blog = blogsData.find(
		(item) =>
			item.id.toString() === id || item.link.replace('/blog/', '') === id
	);

	if (!blog) {
		return (
			<div className='mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-6 text-center'>
				<h1 className='text-2xl font-bold text-slate-950'>Article not found</h1>
				<p className='mt-2 text-sm text-slate-500'>This article may have moved or is no longer available.</p>
				<Link href='/blog' className='mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-slate-900'>
					<ArrowLeft className='h-4 w-4' aria-hidden='true' /> Back to the journal
				</Link>
			</div>
		);
	}

	const relatedBlogs = blogsData
		.filter((item) => item.category === blog.category && item.id !== blog.id)
		.slice(0, 3);

	return (
		<div className='min-h-screen bg-stone-50'>
			<article className='mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8'>
				<Link href='/blog' className='inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-primary'>
					<ArrowLeft className='h-4 w-4' aria-hidden='true' /> Back to the journal
				</Link>

				<header className='mx-auto mt-8 max-w-3xl text-center'>
					<span className='inline-flex rounded-md bg-rose-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary'>
						{blog.category}
					</span>
					<h1 className='mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl'>
						{blog.title}
					</h1>
					<div className='mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-500'>
						<span className='inline-flex items-center gap-2'>
							<CalendarDays className='h-4 w-4' aria-hidden='true' />
							<time dateTime={new Date(blog.date).toISOString()}>{blog.date}</time>
						</span>
						<span className='inline-flex items-center gap-2'>
							<BookOpen className='h-4 w-4' aria-hidden='true' />
							{getReadTime(blog.description)}
						</span>
					</div>
				</header>

				<div className='relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl bg-stone-200 shadow-sm'>
					<Image
						src={blog.image}
						alt={blog.title}
						fill
						priority
						quality={80}
						sizes='(max-width: 1024px) 100vw, 1024px'
						className='object-cover'
					/>
				</div>

				<div className='mx-auto mt-9 max-w-3xl'>
					<p className='text-lg leading-8 text-slate-700'>{blog.description}</p>
				</div>
			</article>

			{relatedBlogs.length > 0 && (
				<aside className='border-t border-slate-200 bg-white'>
					<div className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
						<div className='flex items-end justify-between gap-4'>
							<div>
								<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Keep reading</p>
								<h2 className='mt-2 text-2xl font-bold tracking-tight text-slate-950'>More in {blog.category}</h2>
							</div>
							<Link href='/blog' className='hidden items-center gap-2 text-sm font-semibold text-primary hover:text-slate-900 sm:inline-flex'>
								All articles <ArrowRight className='h-4 w-4' aria-hidden='true' />
							</Link>
						</div>
						<div className='mt-6 grid gap-4 md:grid-cols-3'>
							{relatedBlogs.map((relatedBlog) => (
								<Link
									key={relatedBlog.id}
									href={relatedBlog.link}
									className='group rounded-2xl border border-slate-200 bg-stone-50 p-5 transition-colors hover:border-primary/40 hover:bg-rose-50/40'
								>
									<span className='text-xs font-semibold text-primary'>{relatedBlog.category}</span>
									<h3 className='mt-2 font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary'>
										{relatedBlog.title}
									</h3>
									<p className='mt-2 line-clamp-2 text-sm leading-6 text-slate-600'>{relatedBlog.description}</p>
								</Link>
							))}
						</div>
					</div>
				</aside>
			)}
		</div>
	);
};

export default SingleBlogContainer;
