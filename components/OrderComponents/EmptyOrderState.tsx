import { Package } from 'lucide-react';
import Link from 'next/link';

const EmptyOrderState = ({ isAuthenticated = true }: { isAuthenticated?: boolean }) => (
  <section
    className="flex min-h-[40vh] flex-col items-center justify-center px-4 py-12 text-center"
    aria-labelledby="empty-orders-title"
  >
    <div className="mb-6 rounded-full bg-rose-50 p-5 text-rose-600">
      <Package aria-hidden="true" className="h-10 w-10" />
    </div>
    <h2 id="empty-orders-title" className="text-2xl font-bold text-gray-900">
      {isAuthenticated ? 'No orders yet' : 'Sign in to view your orders'}
    </h2>
    <p className="mt-3 max-w-md text-gray-600">
      {isAuthenticated
        ? 'Your purchases will appear here once you place an order.'
        : 'Your order history is connected to your account. Sign in to pick up where you left off.'}
    </p>
    <Link
      href={isAuthenticated ? '/products' : '/login'}
      className="mt-7 inline-flex min-h-11 items-center justify-center rounded-lg bg-rose-600 px-6 py-3 font-medium text-white transition-colors hover:bg-rose-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
    >
      {isAuthenticated ? 'Explore products' : 'Sign in'}
    </Link>
  </section>
);

export default EmptyOrderState;
