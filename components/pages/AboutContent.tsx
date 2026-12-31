'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GoldDivider } from '@/components/ui/GoldDivider';
import { Reveal } from '@/components/ui/Reveal';
import { SmartImage } from '@/components/ui/SmartImage';
import { Check, Gem, Hammer, Globe, Award } from 'lucide-react';

const MILESTONES = [
  { year: '1985', text: 'The first workshop opens on the historic streets of Lahore, with a single bench and a promise of enduring craft.' },
  { year: '1998', text: 'The Heritage timepiece is launched — the signature of the house that defines the SHEIKH BRAND standard to this day.' },
  { year: '2012', text: 'International expansion brings the collection to clients across the Middle East and Europe.' },
  { year: 'Today', text: 'Over 120,000 clients trust SHEIKH BRAND — a legacy of quiet luxury, crafted in Lahore and worn worldwide.' },
];

const VALUES = [
  { icon: Hammer, title: 'Hand-Finished', text: 'Every case, dial and strap is finished by hand — never rushed, never compromised.' },
  { icon: Gem, title: 'Genuine Materials', text: 'Sapphire crystal, solid gold plating and full-grain leather — the real thing, every time.' },
  { icon: Globe, title: 'Worldwide Craft', text: 'Assembled in Lahore, delivered with care to clients across the globe.' },
  { icon: Award, title: 'Heritage Standard', text: 'Forty years of uncompromising quality, carried into every piece we create.' },
];

export function AboutContent() {
  return (
    <div>
      {/* hero */}
      <section className="relative overflow-hidden border-b border-sand-200/70 bg-ivory-sheen py-24 md:py-36">
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[70%] -translate-x-1/2 rounded-full bg-gold-200/30 blur-[120px]" />
        <div className="relative mx-auto max-w-[1400px] px-6 md:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal>
              <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">The House of Sheikh Brand</p>
              <h1 className="mt-4 font-serif text-5xl leading-tight text-charcoal-900 md:text-6xl">
                A legacy written in gold.
              </h1>
              <p className="mt-6 font-serif text-xl italic leading-relaxed text-charcoal-600">
                SHEIKH BRAND was founded in 1985 on a simple conviction: that true luxury is measured
                not in loudness, but in the details that endure for generations.
              </p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal-500">
                From a single workshop in Lahore to a worldwide house of craft, every timepiece and
                accessory still carries that original promise — uncompromising materials, meticulous
                hand-finishing, and a standard worthy of the name.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gold-gradient opacity-10 blur-2xl" />
                <div className="relative overflow-hidden rounded-[2rem] border border-sand-200/70 shadow-soft-lg">
                  <div className="aspect-[4/5]">
                    <SmartImage
                      src="/images/products/watch-royal-champagne-1.jpg"
                      alt="SHEIKH BRAND heritage"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-8 md:py-32">
        <SectionHeading
          eyebrow="What We Stand For"
          title="The Sheikh Brand Principles"
          subtitle="Four principles guide every decision, every piece and every relationship we build."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="rounded-2xl border border-sand-200/70 bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-50 text-gold-700">
                <v.icon size={20} />
              </span>
              <h3 className="mt-5 font-serif text-2xl text-charcoal-800">{v.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-charcoal-500">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* timeline */}
      <section className="bg-ivory-100 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-8">
          <SectionHeading eyebrow="Our Journey" title="Forty Years of Heritage" />
          <div className="mt-16 max-w-3xl">
            <GoldDivider className="mb-10" />
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
                className={`flex gap-6 ${i % 2 === 0 ? '' : 'flex-row-reverse text-right'}`}
              >
                <div className="w-20 shrink-0">
                  <p className="font-serif text-3xl text-gold-700">{m.year}</p>
                </div>
                <div className="border-l-2 border-sand-300 pb-10 pl-6">
                  <p className="font-sans text-sm leading-relaxed text-charcoal-600">{m.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* promise */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-8 md:py-32">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-gold-500/30 bg-ivory-sheen px-8 py-20 text-center md:px-16">
          <div className="pointer-events-none absolute inset-6 rounded-[2rem] border border-gold-500/40" />
          <div className="relative">
            <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">The Promise</p>
            <h2 className="mx-auto mt-4 max-w-3xl font-serif text-3xl leading-tight text-charcoal-900 md:text-5xl">
              Every piece we create is made to be inherited — not merely worn.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {['Hand-assembled', 'Genuine materials', '2-year warranty', 'Lifetime concierge care'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 rounded-full border border-gold-500/50 bg-white/70 px-5 py-2.5 font-sans text-[11px] uppercase tracking-wider text-gold-700">
                  <Check size={12} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
