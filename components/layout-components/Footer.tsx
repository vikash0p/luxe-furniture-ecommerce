import { Link } from 'next-view-transitions';
import { Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { ToastError, ToastSuccess } from '@/src/utils/ReactToastify';

export default function Footer() {
  const [email, setEmail] = useState('');

  const subscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) {
      ToastError('Please enter a valid email address.');
      return;
    }
    ToastSuccess('Subscribed successfully!');
    setEmail('');
  };

  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr_1.2fr]">
          <div>
            <Link href="/" className="text-3xl font-bold text-white" aria-label="Luxe Furniture home">
              Luxe<span className="text-primary">.</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Thoughtfully curated furniture for beautiful, comfortable spaces.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Explore</h2>
            <nav className="mt-5 flex flex-col gap-3 text-sm" aria-label="Footer navigation">
              <Link href="/" className="transition hover:text-white">Home</Link>
              <Link href="/products" className="transition hover:text-white">Products</Link>
              <Link href="/about" className="transition hover:text-white">About us</Link>
              <Link href="/blog" className="transition hover:text-white">Journal</Link>
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Support</h2>
            <nav className="mt-5 flex flex-col gap-3 text-sm" aria-label="Support navigation">
              <Link href="/contact" className="transition hover:text-white">Contact</Link>
              <Link href="/cart" className="transition hover:text-white">Shopping cart</Link>
              <Link href="/wishlist" className="transition hover:text-white">Wishlist</Link>
              <Link href="/orders" className="transition hover:text-white">Track order</Link>
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Stay inspired</h2>
            <p className="mt-5 text-sm leading-6 text-slate-400">Get new arrivals and interior ideas in your inbox.</p>
            <form onSubmit={subscribe} className="mt-5 flex rounded-xl border border-white/10 bg-white/5 p-1 focus-within:border-primary">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input id="footer-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-slate-500" />
              <button type="submit" className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-custom-1">Join</button>
            </form>
            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <a href="mailto:Vikash752200@gmail.com" className="flex items-center gap-2 hover:text-white"><Mail className="h-3.5 w-3.5" /> Vikash752200@gmail.com</a>
              <span className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> +91 844 892 5560</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} Luxe Furniture. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
