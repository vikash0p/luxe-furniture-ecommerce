import SingleBlogContainer from '@/components/BlogComponents/SingleBlogContainer';
import { blogsData } from '@/src/data/BlogData';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ id: string }>;
};

const findBlog = (id: string) =>
  blogsData.find(
    (blog) =>
      blog.id.toString() === id || blog.link.replace('/blog/', '') === id
  );

export function generateStaticParams() {
  return blogsData.map((blog) => ({
    id: blog.link.replace('/blog/', ''),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const blog = findBlog(id);

  if (!blog) {
    return {
      title: 'Article Not Found | Luxe Furniture',
      description: 'This blog post could not be found.',
    };
  }

  return {
    title: `${blog.title} | Luxe Furniture Journal`,
    description: blog.description,
    keywords: [
      blog.category,
      blog.title,
      'home decor',
      'interior design',
      'furniture design',
    ],
    openGraph: {
      type: 'article',
      title: blog.title,
      description: blog.description,
      images: [blog.image],
    },
  };
}

export default async function SingleBlog({ params }: Props) {
  const { id } = await params;
  if (!findBlog(id)) notFound();

  return (
    <main className='min-h-screen bg-white text-gray-800'>
      <SingleBlogContainer id={id} />
    </main>
  );
}
