'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useWishlist } from '@/store/wishlist';
import { useCart } from '@/store/cart';
import { ProductGrid } from '@/components/product/ProductGrid';
import { PageHeader } from '@/components/shop/PageHeader';

export default function WishlistPage() {
  const ids = useWishlist((s) => s.ids);
  const [products, setProducts] = useState<Product[]>([]);
  const add = useCart((s) => s.add);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setProducts((data.products as Product[]).filter((p) => ids.includes(p.id)));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [ids]);

  return (
    <>
      <PageHeader eyebrow="Saved For Later" title="Your Wishlist" subtitle="The pieces you have set aside — the next step is to make them yours." />
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-8 md:py-20">
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-5 py-28 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-sand-300 text-charcoal-300">
              <Heart size={28} />
            </span>
            <p className="font-serif text-2xl text-charcoal-700">Your wishlist is empty</p>
            <p className="font-sans text-sm text-charcoal-500">Tap the heart on any piece to save it here.</p>
            <Link
              href="/shop"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-charcoal-800 px-10 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-colors hover:bg-gold-600"
            >
              <ShoppingBag size={14} />
              Browse the Collection
            </Link>
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </>
  );
}
