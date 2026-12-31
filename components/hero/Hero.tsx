'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Watch3D } from '@/components/hero/Watch3D';
import { Logo } from '@/components/Layout/Logo';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
} as const;

const item = {
  hidden: { opacity: 0, y: 42 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const } },
} as const;

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const watchWrapRef = useRef<HTMLDivElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    const setup = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        // parallax on scroll
        if (watchWrapRef.current) {
          gsap.to(watchWrapRef.current, {
            y: -120,
            scale: 0.92,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
        if (textWrapRef.current) {
          gsap.to(textWrapRef.current, {
            y: -70,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top top',
              end: '35% top',
              scrub: true,
            },
          });
        }
      }, rootRef);
    };
    setup();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-ivory-sheen"
    >
      {/* gold glow field */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[55%] top-[38%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-300/25 blur-[120px] animate-glow" />
        <div className="absolute right-[8%] top-[12%] h-[280px] w-[280px] rounded-full bg-gold-200/30 blur-[90px]" />
        <div className="absolute left-[4%] bottom-[6%] h-[240px] w-[240px] rounded-full bg-sand-300/40 blur-[100px]" />
      </div>

      {/* decorative gold lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-1/2 h-px w-[18%] bg-gold-line opacity-60" />
        <div className="absolute right-0 top-24 h-px w-[14%] bg-gold-line opacity-50" />
        <div className="absolute left-[12%] bottom-24 h-px w-[10%] bg-gold-line opacity-40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-6 pb-16 pt-28 md:px-8">
        {/* wordmark entry */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-2 text-center"
        >
          <motion.div variants={item}>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-px w-10 bg-gold-500" />
              <Sparkles size={14} className="text-gold-600" />
              <span className="h-px w-10 bg-gold-500" />
            </div>
            <Logo />
          </motion.div>
          <motion.p
            variants={item}
            className="font-sans text-[10px] uppercase tracking-ultra text-gold-700"
          >
            Legacy of Precision · Est. 1985
          </motion.p>
        </motion.div>

        <div className="mt-10 flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between">
          {/* text column */}
          <div ref={textWrapRef} className="max-w-xl text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="mb-5 flex items-center justify-center gap-2 lg:justify-start"
            >
              <span className="h-px w-8 bg-gold-500" />
              <span className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">
                The New Signature Collection
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 46 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl leading-[1.02] text-charcoal-900 sm:text-6xl md:text-7xl"
            >
              ELEVATE YOUR
              <br />
              <span className="bg-gold-gradient bg-clip-text text-transparent"> STYLE.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-6 font-serif text-xl italic leading-relaxed text-charcoal-600 sm:text-2xl"
            >
              Discover Luxury. Define Your Identity.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.05 }}
              className="mt-4 max-w-md font-sans text-sm leading-relaxed text-charcoal-500 lg:ml-0"
            >
              Timepieces and accessories crafted from the finest materials — where
              heritage horology meets modern elegance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
            >
              <Link
                href="/collections/featured"
                className="group inline-flex items-center gap-2.5 rounded-full bg-charcoal-800 px-10 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-all hover:bg-charcoal-900 hover:shadow-soft-lg"
              >
                Explore Collection
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2.5 rounded-full border border-gold-500/80 bg-white/60 px-10 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-gold-800 backdrop-blur transition-all hover:bg-gold-500 hover:text-ivory-50"
              >
                Shop Now
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="mt-12 flex items-center justify-center gap-10 lg:justify-start"
            >
              {[
                ['40+', 'Years of Heritage'],
                ['120K+', 'Trusted Clients'],
                ['4.9★', 'Client Rating'],
              ].map(([stat, label]) => (
                <div key={label} className="text-center lg:text-left">
                  <div className="font-serif text-3xl text-gold-700">{stat}</div>
                  <div className="mt-1 font-sans text-[11px] uppercase tracking-wider text-charcoal-500">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* 3D watch showcase */}
          <motion.div
            ref={watchWrapRef}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[420px] w-full max-w-md md:h-[520px]"
          >
            {/* halo */}
            <div className="pointer-events-none absolute inset-6 rounded-full bg-gold-gradient opacity-15 blur-3xl" />
            {/* rotating ring frame */}
            <div className="pointer-events-none absolute inset-3 animate-spin-slow rounded-full border border-dashed border-gold-400/40" />
            <div className="pointer-events-none absolute inset-12 rounded-full border border-gold-400/25" />
            <Watch3D />
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-sans text-[10px] uppercase tracking-ultra text-charcoal-500">Scroll</span>
          <span className="flex h-9 w-5 justify-center rounded-full border border-gold-500/50 pt-1.5">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-gold-500"
            />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
