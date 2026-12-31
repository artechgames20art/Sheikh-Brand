'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

export function CTASection() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-12 md:px-8 md:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-gold-500/30 bg-ivory-sheen px-8 py-20 text-center shadow-soft-lg md:px-16 md:py-28">
          {/* ornamental gold frame */}
          <div className="pointer-events-none absolute inset-6 rounded-[2rem] border border-gold-500/40" />
          <div className="pointer-events-none absolute inset-10 rounded-[1.6rem] border border-gold-500/20" />

          <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[40%] -translate-x-1/2 bg-gold-line opacity-70" />
          <div className="pointer-events-none absolute left-1/2 bottom-0 h-px w-[40%] -translate-x-1/2 bg-gold-line opacity-70" />

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 flex items-center justify-center gap-3"
            >
              <span className="h-px w-10 bg-gold-500" />
              <span className="font-sans text-[11px] uppercase tracking-ultra text-gold-700">
                The Invitation
              </span>
              <span className="h-px w-10 bg-gold-500" />
            </motion.div>
            <h2 className="font-serif text-4xl leading-tight text-charcoal-900 md:text-6xl">
              Your legacy begins with a single piece.
            </h2>
            <p className="mx-auto mt-6 max-w-xl font-serif text-lg italic leading-relaxed text-charcoal-600">
              Enter the world of SHEIKH BRAND and discover the collection that defines a lifetime.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2.5 rounded-full bg-charcoal-800 px-12 py-4.5 font-sans text-sm font-medium uppercase tracking-wide2 text-ivory-50 transition-all hover:bg-charcoal-900 hover:shadow-gold"
              >
                Enter the Collection
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/70 px-12 py-4.5 font-sans text-sm font-medium uppercase tracking-wide2 text-gold-800 transition-colors hover:bg-gold-500 hover:text-ivory-50"
              >
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
