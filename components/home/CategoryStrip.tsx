'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Category, Product } from '@/lib/types';
import { Reveal } from '@/components/ui/Reveal';

interface CategoryStripProps {
  categories: Category[];
  products: Product[];
}

const COLLECTIONS = [
  {
    key: 'new',
    name: 'New Arrivals',
    href: '/collections/new-arrivals',
    blurb: 'The latest expressions of the house',
    grad: 'from-gold-100 to-gold-50',
  },
  {
    key: 'best',
    name: 'Best Sellers',
    href: '/collections/best-sellers',
    blurb: 'The pieces clients return for',
    grad: 'from-sand-100 to-ivory-200',
  },
  {
    key: 'exclusive',
    name: 'Exclusive Collection',
    href: '/collections/exclusive',
    blurb: 'Limited, numbered, unmistakable',
    grad: 'from-charcoal-100 to-sand-100',
  },
];

export function CategoryStrip({ categories, products }: CategoryStripProps) {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-8 md:py-32">
      <Reveal className="mb-14 text-center">
        <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">Curated Edit</p>
        <h2 className="mt-4 font-serif text-4xl text-charcoal-800 md:text-5xl">Explore the Collections</h2>
        <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-charcoal-500">
          Five ways to enter the world of SHEIKH BRAND — from our flagship timepieces to the
          season's most coveted pieces.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((cat, i) => {
          const count = products.filter((p) => p.category === cat.slug).length;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Link
                href={`/categories/${cat.slug}`}
                className="group relative block h-full overflow-hidden rounded-2xl border border-sand-200/70 bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft-lg"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold-gradient transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-start justify-between">
                  <span className="font-serif text-4xl text-gold-600/80">0{i + 1}</span>
                  <ArrowUpRight
                    size={20}
                    className="text-charcoal-400 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-700"
                  />
                </div>
                <h3 className="mt-8 font-serif text-3xl text-charcoal-800">{cat.name}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-charcoal-500">{cat.description}</p>
                <p className="mt-6 font-sans text-[11px] uppercase tracking-widest text-gold-700">
                  {count} {count === 1 ? 'piece' : 'pieces'}
                </p>
              </Link>
            </motion.div>
          );
        })}

        {COLLECTIONS.map((c, i) => {
          const count =
            c.key === 'new'
              ? products.filter((p) => p.isNew).length
              : c.key === 'best'
                ? products.filter((p) => p.isBestSeller).length
                : products.filter((p) => p.isExclusive).length;
          return (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.1 }}
            >
              <Link
                href={c.href}
                className={`group relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl border border-sand-200/70 bg-gradient-to-br p-8 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft-lg ${c.grad}`}
              >
                <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(205,160,67,0.25), transparent 55%)' }} />
                <div className="relative">
                  <span className="font-sans text-[11px] uppercase tracking-ultra text-gold-700">The Edit</span>
                  <h3 className="mt-3 font-serif text-3xl text-charcoal-800">{c.name}</h3>
                  <p className="mt-2 font-sans text-sm text-charcoal-500">{c.blurb}</p>
                  <p className="mt-6 font-sans text-[11px] uppercase tracking-widest text-charcoal-500">
                    {count} {count === 1 ? 'piece' : 'pieces'}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
