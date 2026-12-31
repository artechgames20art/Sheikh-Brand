'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/product/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface FeaturedCollectionProps {
  products: Product[];
}

/** Premium horizontal product showcase — scroll-snap with drag-to-scroll. */
export function FeaturedCollection({ products }: FeaturedCollectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const onWheel = (e: React.WheelEvent) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft += e.deltaY * 0.9;
  };

  return (
    <section className="relative overflow-hidden bg-ivory-100 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ivory-100 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ivory-100 to-transparent" />

      <div className="mx-auto max-w-[1400px] px-6 md:px-8">
        <div className="mb-14 flex flex-col items-end justify-between gap-6 sm:flex-row">
          <SectionHeading
            eyebrow="Featured"
            title="The Signature Collection"
            subtitle="Hand-selected flagship pieces that define the SHEIKH BRAND legacy — each one a statement of enduring elegance."
            align="left"
          />
          <Link
            href="/collections/featured"
            className="group inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wide2 text-gold-700 transition-colors hover:text-gold-800"
          >
            View All
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div
        ref={trackRef}
        onWheel={onWheel}
        className="no-scrollbar flex snap-x snap-mandatory gap-7 px-6 pb-4 md:px-8"
        style={{ scrollbarWidth: 'none' }}
      >
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="w-[78%] shrink-0 snap-start sm:w-[56%] md:w-[38%] lg:w-[26%]"
          >
            <ProductCard product={product} index={i} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
