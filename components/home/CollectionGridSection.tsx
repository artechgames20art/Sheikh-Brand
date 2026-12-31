'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/types';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Reveal } from '@/components/ui/Reveal';

interface CollectionGridSectionProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  products: Product[];
  href: string;
  linkLabel: string;
}

export function CollectionGridSection({
  eyebrow,
  title,
  subtitle,
  products,
  href,
  linkLabel,
}: CollectionGridSectionProps) {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-8 md:py-32">
      <div className="mb-14 flex flex-col items-end justify-between gap-6 sm:flex-row">
        <Reveal className="max-w-xl">
          <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">{eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-charcoal-800 md:text-5xl">{title}</h2>
          {subtitle && (
            <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal-500">{subtitle}</p>
          )}
        </Reveal>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="shrink-0"
        >
          <Link
            href={href}
            className="group inline-flex items-center gap-2 rounded-full border border-gold-500/60 px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-wide2 text-gold-700 transition-colors hover:bg-gold-500 hover:text-ivory-50"
          >
            {linkLabel}
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
