'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Instagram, Facebook, Twitter, Send, ArrowRight } from 'lucide-react';
import { Logo } from '@/components/Layout/Logo';
import { GoldDivider } from '@/components/ui/GoldDivider';

const FOOTER_LINKS = [
  {
    heading: 'Shop',
    links: [
      { label: 'All Products', href: '/shop' },
      { label: 'Watches', href: '/categories/watches' },
      { label: 'Accessories', href: '/categories/premium-accessories' },
      { label: 'New Arrivals', href: '/collections/new-arrivals' },
      { label: 'Best Sellers', href: '/collections/best-sellers' },
    ],
  },
  {
    heading: 'House',
    links: [
      { label: 'About Sheikh Brand', href: '/about' },
      { label: 'Featured Collection', href: '/collections/featured' },
      { label: 'Exclusive Collection', href: '/collections/exclusive' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
      { label: 'Admin Dashboard', href: '/admin' },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setDone(true);
      setEmail('');
      window.setTimeout(() => setDone(false), 3500);
    }
  };

  return (
    <footer className="relative mt-24 overflow-hidden bg-ivory-100">
      {/* decorative gold arch */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold-line" />

      <div className="mx-auto max-w-[1400px] px-6 pb-12 pt-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-6 max-w-xs font-serif text-lg italic leading-relaxed text-charcoal-600">
              “Elegance is not about being noticed — it is about being remembered.”
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal-500">
              A legacy of craftsmanship, designed in Lahore and crafted for the world.
            </p>

            <form onSubmit={subscribe} className="mt-8 flex max-w-sm items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for private previews"
                className="w-full rounded-full border border-sand-300 bg-white px-5 py-3 font-sans text-sm text-charcoal-800 placeholder:text-charcoal-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/30"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 text-ivory-50 transition-transform hover:-translate-y-0.5"
              >
                {done ? <ArrowRight size={16} /> : <Send size={15} />}
              </button>
            </form>
            <p className="mt-3 font-sans text-[11px] text-charcoal-400">
              {done ? 'Welcome to the inner circle. Check your inbox.' : 'Join for early access to collections.'}
            </p>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-sans text-[11px] font-medium uppercase tracking-ultra text-gold-700">{col.heading}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-charcoal-600 transition-colors hover:text-gold-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <GoldDivider className="my-12" />

        <div className="flex flex-col items-center justify-between gap-6 border-t border-sand-200 pt-8 md:flex-row">
          <div className="flex items-center gap-6">
            <span className="font-sans text-[11px] uppercase tracking-widest text-charcoal-500">
              Trusted by discerning clients worldwide
            </span>
            <div className="hidden h-4 w-px bg-sand-300 md:block" />
            <div className="flex items-center gap-3 text-charcoal-500">
              <span className="font-sans text-[11px] uppercase tracking-wider">Secure Checkout</span>
              <span className="text-gold-500">✦</span>
              <span className="font-sans text-[11px] uppercase tracking-wider">2-Year Warranty</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Social link"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand-300 text-charcoal-600 transition-all hover:border-gold-500 hover:text-gold-600"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 font-sans text-[11px] text-charcoal-400">
          © {new Date().getFullYear()} SHEIKH BRAND. All rights reserved. Crafted with precision in Lahore.
        </p>
      </div>
    </footer>
  );
}
