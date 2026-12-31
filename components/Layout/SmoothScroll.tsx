'use client';

import { useEffect } from 'react';

interface LenisLike {
  raf: (time: number) => void;
  destroy: () => void;
  on: (event: 'scroll', cb: () => void) => void;
}

/**
 * Smooth-scroll provider: wires Lenis into the document scroll and keeps
 * GSAP ScrollTrigger in sync. Active only on pages with animations.
 */
export function SmoothScroll() {
  useEffect(() => {
    let lenis: LenisLike | null = null;
    let frame = 0;

    const init = async () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      try {
        const Lenis = (await import('lenis')).default;
        lenis = new Lenis({
          duration: 1.15,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.6,
        }) as LenisLike;

        let ScrollTrigger: { update: () => void } | null = null;
        try {
          ScrollTrigger = (await import('gsap/ScrollTrigger')).ScrollTrigger;
        } catch {
          ScrollTrigger = null;
        }

        const raf = (time: number) => {
          lenis?.raf(time);
          if (ScrollTrigger) ScrollTrigger.update();
          frame = requestAnimationFrame(raf);
        };
        frame = requestAnimationFrame(raf);

        lenis.on('scroll', () => {
          if (ScrollTrigger) ScrollTrigger.update();
        });
      } catch {
        /* smooth scroll is progressive enhancement */
      }
    };

    init();

    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
