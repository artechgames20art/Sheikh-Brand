'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react';
import { Logo } from '@/components/Layout/Logo';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { href: '/shop', label: 'Shop All' },
  { href: '/categories/watches', label: 'Watches' },
  { href: '/categories/premium-accessories', label: 'Accessories' },
  { href: '/collections/new-arrivals', label: 'New Arrivals' },
  { href: '/collections/best-sellers', label: 'Best Sellers' },
  { href: '/collections/exclusive', label: 'Exclusive' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const cartCount = useCart((s) => s.totalItems());
  const wishCount = useWishlist((s) => s.count());
  const openCart = useCart((s) => s.open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/shop?q=${encodeURIComponent(query.trim())}`;
    }
  };

  const isActive = (href: string) =>
    href === '/shop' ? pathname.startsWith('/shop') || pathname === '/categories' || pathname.startsWith('/categories') : pathname.startsWith(href);

  return (
    <>
      {/* Announcement bar */}
      <div className="relative z-30 bg-charcoal-900 text-gold-200">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center px-6 py-2 text-[11px] font-sans tracking-widest uppercase">
          <span className="opacity-90">Complimentary worldwide shipping on all orders</span>
          <span className="mx-4 text-gold-500">✦</span>
          <span className="opacity-90">Crafted for the modern sheikh</span>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-30 transition-all duration-500',
          scrolled
            ? 'bg-ivory-50/85 backdrop-blur-xl shadow-[0_8px_30px_-18px_rgba(28,27,23,0.35)] border-b border-sand-200/60'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 py-4 md:px-8 lg:py-5">
          <div className="flex w-[40%] items-center">
            <Logo light={!scrolled && pathname === '/'} />
          </div>

          <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'group relative px-3 py-2 font-sans text-[13px] uppercase tracking-wide2 transition-colors duration-300',
                  isActive(link.href) ? 'text-gold-700' : 'text-charcoal-700 hover:text-gold-600'
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute inset-x-3 -bottom-0.5 h-px origin-left transition-transform duration-300',
                    isActive(link.href) ? 'scale-x-100 bg-gold-500' : 'scale-x-0 bg-gold-500 group-hover:scale-x-100'
                  )}
                />
              </Link>
            ))}
          </div>

          <div className="flex w-[40%] items-center justify-end gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal-700 transition-colors hover:bg-sand-100 hover:text-gold-700"
            >
              <Search size={18} />
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full text-charcoal-700 transition-colors hover:bg-sand-100 hover:text-gold-700 sm:flex"
            >
              <Heart size={18} />
              {wishCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[9px] font-semibold text-ivory-50">
                  {wishCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-charcoal-700 transition-colors hover:bg-sand-100 hover:text-gold-700"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[9px] font-semibold text-ivory-50"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal-700 transition-colors hover:bg-sand-100 lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>

        {/* Search panel */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-sand-200/60 bg-ivory-50/95 backdrop-blur-xl"
            >
              <form onSubmit={submitSearch} className="mx-auto flex max-w-[1400px] items-center gap-4 px-6 py-5">
                <Search size={18} className="text-gold-600" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search timepieces and accessories…"
                  className="flex-1 bg-transparent font-serif text-2xl text-charcoal-800 placeholder:text-charcoal-400 focus:outline-none"
                />
                <button type="submit" className="font-sans text-xs uppercase tracking-wide2 text-gold-700 hover:text-gold-800">
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-charcoal-900/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 34 }}
              className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col bg-ivory-50 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-sand-200 px-6 py-5">
                <Logo />
                <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="text-charcoal-700 hover:text-gold-700">
                  <X size={22} />
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'block border-b border-sand-200/60 py-4 font-serif text-2xl text-charcoal-800 transition-colors hover:text-gold-700',
                        isActive(link.href) && 'text-gold-700'
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <Link href="/contact" className="block py-4 font-serif text-2xl text-charcoal-800 hover:text-gold-700">
                  Contact
                </Link>
              </div>
              <div className="border-t border-sand-200 px-6 py-5">
                <Link href="/shop" className="block text-center">
                  <span className="inline-flex w-full rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50">
                    Shop the Collection
                  </span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
