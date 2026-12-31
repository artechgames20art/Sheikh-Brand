'use client';

import { ShieldCheck, Truck, Headphones, Gem } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

const VALUES = [
  { icon: Gem, title: 'Genuine Luxury', text: 'Authentic materials, verified craftsmanship.' },
  { icon: ShieldCheck, title: '2-Year Warranty', text: 'International coverage on every timepiece.' },
  { icon: Truck, title: 'Worldwide Shipping', text: 'Complimentary, fully tracked, insured.' },
  { icon: Headphones, title: 'Concierge Care', text: 'A dedicated advisor for every order.' },
];

export function ValueStrip() {
  return (
    <section className="border-y border-sand-200/70 bg-ivory-50">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-sand-200/70 md:grid-cols-4">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08} className="flex items-center gap-4 p-8 md:gap-5 md:p-10">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-50 text-gold-700">
              <v.icon size={20} />
            </span>
            <div>
              <h3 className="font-serif text-lg text-charcoal-800">{v.title}</h3>
              <p className="mt-1 font-sans text-xs leading-relaxed text-charcoal-500">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
