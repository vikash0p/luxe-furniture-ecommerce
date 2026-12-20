import type { Metadata } from 'next';

const BASE_URL = 'https://luxe-furniture-ecommerce.vercel.app';

export const BlogMeta: Metadata = {
  title: 'Furniture & Interior Design Journal | Luxe Furniture',
  description:
    'Discover furniture inspiration, practical buying guides, and expert interior design tips to create a home you love.',
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: `/blog`,
  },
  keywords: [
    'luxury furniture trends',
    'home interior design tips',
    'furniture buying guides',
    'Faridabad home decor',
    'premium furniture care',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    title: 'Furniture & Interior Design Journal | Luxe Furniture',
    description:
      'Furniture inspiration, practical buying guides, and expert interior design tips.',
    url: '/blog',
  },
};
