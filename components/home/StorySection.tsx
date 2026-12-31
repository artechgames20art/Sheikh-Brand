'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SmartImage } from '@/components/ui/SmartImage';

const REASONS = [
  'Master watchmakers assembling each timepiece by hand',
  'Genuine materials — sapphire crystal, solid gold plating, full-grain leather',
  'Complimentary worldwide shipping with full insurance',
  'A dedicated concierge for every order, lifelong care',
];

export function StorySection() {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    const setup = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled || !imgRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.to(imgRef.current, {
          y: -90,
          ease: 'none',
          scrollTrigger: { trigger: imgRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    };
    setup();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-8 md:py-36">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* image with parallax */}
        <div ref={imgRef} className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gold-gradient opacity-10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-sand-200/70 shadow-soft-lg">
            <div className="aspect-[4/5]">
              <SmartImage
                src="/images/products/watch-skeleton-gold-1.jpg"
                alt="SHEIKH BRAND master craftsmanship"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className="absolute -bottom-8 -right-6 w-44 rounded-2xl border border-sand-200/70 bg-white/90 p-6 shadow-soft backdrop-blur md:-right-10 md:w-52">
            <p className="font-serif text-4xl text-gold-700">1985</p>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-wider text-charcoal-500">
              Founded in Lahore
            </p>
          </div>
        </div>

        {/* text */}
        <div>
          <Reveal>
            <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">
              Our Story
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-charcoal-800 md:text-5xl">
              Four decades of quiet luxury
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 font-serif text-lg italic leading-relaxed text-charcoal-600">
              SHEIKH BRAND began with a single workshop on the historic streets of Lahore —
              a belief that true luxury is measured not in loudness, but in the details
              that endure.
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal-500">
              From that first bench to the present day, every timepiece and accessory carries
              the same promise: uncompromising materials, meticulous hand-finishing, and a
              standard worthy of the name. What we create is not merely worn — it is inherited.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <h3 className="mt-12 font-sans text-[11px] font-medium uppercase tracking-ultra text-gold-700">
              Why Choose Us
            </h3>
            <ul className="mt-6 space-y-4">
              {REASONS.map((reason, i) => (
                <motion.li
                  key={reason}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-700">
                    <Check size={13} />
                  </span>
                  <span className="font-sans text-sm leading-relaxed text-charcoal-700">{reason}</span>
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
