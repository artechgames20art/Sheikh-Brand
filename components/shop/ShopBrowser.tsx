'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import type { Product } from '@/lib/types';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Reveal } from '@/components/ui/Reveal';

interface ShopBrowserProps {
  products: Product[];
  collection?: string;
  q?: string;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest';

const COLLECTION_TABS = [
  { key: 'all', label: 'All' },
  { key: 'featured', label: 'Featured' },
  { key: 'best-sellers', label: 'Best Sellers' },
  { key: 'new-arrivals', label: 'New Arrivals' },
  { key: 'exclusive', label: 'Exclusive' },
];

export function ShopBrowser({ products, collection, q }: ShopBrowserProps) {
  const [sort, setSort] = useState<SortKey>('featured');
  const [activeCollection, setActiveCollection] = useState(collection ?? 'all');

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCollection !== 'all') {
      if (activeCollection === 'featured') list = list.filter((p) => p.featured);
      else if (activeCollection === 'best-sellers') list = list.filter((p) => p.isBestSeller);
      else if (activeCollection === 'new-arrivals') list = list.filter((p) => p.isNew);
      else if (activeCollection === 'exclusive') list = list.filter((p) => p.isExclusive);
    }
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [products, activeCollection, sort]);

  const heading = q
    ? `Results for “${q}”`
    : activeCollection === 'featured'
      ? 'Featured Collection'
      : activeCollection === 'best-sellers'
        ? 'Best Sellers'
        : activeCollection === 'new-arrivals'
          ? 'New Arrivals'
          : activeCollection === 'exclusive'
            ? 'Exclusive Collection'
            : 'The Collection';

  return (
    <div>
      <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal size={16} className="text-gold-600" />
          <span className="font-sans text-[11px] uppercase tracking-ultra text-charcoal-500">
            {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">
            Sort
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-sand-300 bg-white px-4 py-2 font-sans text-xs text-charcoal-700 focus:border-gold-500 focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </Reveal>

      {/* collection chips */}
      <div className="no-scrollbar mb-12 flex gap-3 overflow-x-auto pb-2">
        {COLLECTION_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveCollection(tab.key)}
            className={`shrink-0 rounded-full border px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-widest transition-all ${
              activeCollection === tab.key
                ? 'border-gold-500 bg-gold-500 text-ivory-50 shadow-gold'
                : 'border-sand-300 bg-white text-charcoal-600 hover:border-gold-500 hover:text-gold-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-32 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-sand-300 text-charcoal-300">
            <X size={28} />
          </span>
          <p className="font-serif text-2xl text-charcoal-700">No pieces match this edit</p>
          <p className="font-sans text-sm text-charcoal-500">Try another collection or browse the full range.</p>
        </div>
      ) : (
        <motion.div key={`${activeCollection}-${sort}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-8">
          <ProductGrid products={filtered} />
        </motion.div>
      )}
    </div>
  );
}
