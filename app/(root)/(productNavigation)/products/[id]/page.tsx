import SingleProductContainer from '@/components/productComponent/SingleProductContainer';
import ReusableBanner from '@/components/reusableComponents/ReusableBanner';
import { Metadata } from 'next';
import { Product } from '@/src/types/productInterface';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  let products: Product | undefined;
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://backend-house.vercel.app';
    const response = await fetch(`${baseUrl}/furniture/products/${id}`, {
      next: { revalidate: 60 },
    });
    if (response.ok) {
      const result = await response.json();
      products = result?.product;
    }
  } catch (error) {
    console.error('Unable to load product metadata:', error);
  }

  if (!products) {
    return {
      title: 'Product Not Found | Luxe Furniture',
      description: 'This product could not be found.',
    };
  }

  return {
    title: `${products.title} | Luxe Furniture`,
    description: products.description,
    keywords: [
      products.category,
      products.title,
      products.description,
      'luxury furniture',
      'furniture',
      'modern furniture',
      'home decor',
      'interior design',
    ],
    openGraph: {
      title: products.title,
      description: products.description,
      images: products.image ? [products.image] : undefined,
      type: 'website',
    },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;

  return (
    <div className='bg-stone-50'>
      <ReusableBanner />
      <SingleProductContainer id={id} />
    </div>
  );
}
