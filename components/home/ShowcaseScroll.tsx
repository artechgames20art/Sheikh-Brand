'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/format';
import { SmartImage } from '@/components/ui/SmartImage';

interface ShowcaseScrollProps {
  products: Product[];
}

/** Cinematic GSAP-pinned horizontal gallery — the premium scroll experience. */
export function ShowcaseScroll({ products }: ShowcaseScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return; // native scroll fallback on mobile

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    const setup = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled || !sectionRef.current || !trackRef.current || !viewportRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;

      const build = () => {
        const scrollWidth = track.scrollWidth - window.innerWidth + 80;
        gsap.set(section, { height: Math.max(window.innerHeight, scrollWidth + window.innerHeight) });
        ctx = gsap.context(() => {
          gsap.to(track, {
            x: -scrollWidth,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
              pin: viewport,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                viewport.style.setProperty('--progress', String(p));
              },
            },
          });
        }, section);
      };

      build();
      const onResize = () => {
        ctx?.revert();
        build();
        ScrollTrigger.refresh();
      };
      window.addEventListener('resize', onResize);

      return () => {
        cancelled = true;
        window.removeEventListener('resize', onResize);
      };
    };

    let cleanup: (() => void) | undefined;
    setup().then((fn) => (cleanup = fn));

    return () => {
      cancelled = true;
      ctx?.revert();
      cleanup?.();
    };
  }, [products]);

  return (
    <section ref={sectionRef} className="relative">
      <div className="bg-gradient-to-b from-ivory-50 via-ivory-200/40 to-ivory-100">
        <div className="flex h-screen items-center overflow-hidden">
          {/* progress bar */}
          <div className="pointer-events-none absolute left-0 top-0 z-20 h-px w-full bg-sand-200">
            <motion.div
              className="h-full origin-left bg-gold-gradient"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false }}
              style={{ scaleX: 0, ['--progress' as string]: 0 }}
            />
          </div>

          <div ref={viewportRef} className="absolute inset-0">
            <div ref={trackRef} className="flex h-full items-center gap-8 px-[8vw] pl-[8vw] pr-[12vw]">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-[34%] shrink-0"
              >
                <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-700">
                  Cinematic Edit
                </p>
                <h2 className="mt-4 font-serif text-5xl leading-tight text-charcoal-800 md:text-6xl">
                  A showcase
                  <br />
                  of rare craft.
                </h2>
                <p className="mt-5 max-w-xs font-serif text-lg italic leading-relaxed text-charcoal-500">
                  Scroll to journey through the collection — each piece presented as it deserves.
                </p>
              </motion.div>

              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="relative w-[56%] shrink-0 overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-card md:w-[46%]"
                >
                  <div className="relative aspect-[4/3]">
                    <SmartImage
                      src={product.images[0]}
                      alt={product.name}
                      sizes="(max-width: 768px) 100vw, 46vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-7 right-7 flex items-end justify-between">
                      <div>
                        <p className="font-sans text-[10px] uppercase tracking-ultra text-gold-200">
                          {product.isExclusive ? 'Exclusive' : product.isNew ? 'New' : 'Signature'}
                        </p>
                        <h3 className="mt-1 font-serif text-3xl text-ivory-50">{product.name}</h3>
                      </div>
                      <div className="text-right">
                        <p className="font-sans text-sm text-gold-200">{formatPrice(product.price)}</p>
                        <Link
                          href={`/shop/${product.slug}`}
                          className="mt-2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory-50/40 text-ivory-50 backdrop-blur transition-colors hover:bg-ivory-50 hover:text-charcoal-800"
                          aria-label={`View ${product.name}`}
                        >
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                  <p className="px-7 py-5 font-sans text-sm leading-relaxed text-charcoal-500">
                    {product.shortDescription}
                  </p>
                </motion.div>
              ))}

              <div className="w-[34%] shrink-0 pl-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-3 rounded-full bg-charcoal-800 px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-colors hover:bg-gold-600"
                >
                  Discover Every Piece
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
