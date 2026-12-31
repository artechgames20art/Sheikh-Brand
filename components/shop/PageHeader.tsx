'use client';

import { Reveal } from '@/components/ui/Reveal';
import { GoldDivider } from '@/components/ui/GoldDivider';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-sand-200/70 bg-ivory-sheen py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="absolute left-1/2 top-0 h-72 w-[60%] -translate-x-1/2 rounded-full bg-gold-200/30 blur-[110px]" />
      </div>
      <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-8">
        <Reveal>
          {eyebrow && (
            <p className="mb-4 font-sans text-[11px] uppercase tracking-ultra text-gold-600">{eyebrow}</p>
          )}
          <h1 className="font-serif text-4xl leading-tight text-charcoal-900 sm:text-5xl md:text-6xl">{title}</h1>
          {subtitle && (
            <p className="mx-auto mt-5 max-w-2xl font-serif text-lg italic leading-relaxed text-charcoal-500">
              {subtitle}
            </p>
          )}
          <div className="mt-8">
            <GoldDivider />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
