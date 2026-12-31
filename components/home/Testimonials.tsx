'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

const REVIEWS = [
  {
    name: 'Ahmed Khan',
    location: 'Lahore, PK',
    rating: 5,
    text: 'The Heritage Gold is the finest timepiece I have ever owned. The craftsmanship is breathtaking — it arrived in impeccable presentation and the concierge care is unmatched.',
  },
  {
    name: 'Fatima Riaz',
    location: 'Karachi, PK',
    rating: 5,
    text: 'I gifted the Chronograph Majesty to my father. The attention to detail — from the packaging to the watch itself — feels truly luxurious. He wears it every single day.',
  },
  {
    name: 'Omar Al-Farsi',
    location: 'Dubai, UAE',
    rating: 5,
    text: 'SHEIKH BRAND delivers international-standard luxury at a fraction of the houses in the region. The Skeleton Genesis drew compliments the moment I stepped into the room.',
  },
  {
    name: 'Yusra Malik',
    location: 'Islamabad, PK',
    rating: 5,
    text: 'The Aurora sunglasses and Heritage wallet complete my wardrobe beautifully. Shipping was fast and the quality is exactly what a premium brand should promise.',
  },
];

export function Testimonials() {
  return (
    <section className="bg-ivory-100 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-8">
        <SectionHeading
          eyebrow="Client Voices"
          title="A Legacy Clients Trust"
          subtitle="Over one hundred thousand discerning clients across the world have chosen SHEIKH BRAND — here is what a few of them say."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {REVIEWS.map((review, i) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.12 }}
              className="relative overflow-hidden rounded-2xl border border-sand-200/70 bg-white p-9 shadow-soft"
            >
              <span className="pointer-events-none absolute -top-6 right-6 font-serif text-[120px] leading-none text-gold-500/12">
                “
              </span>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} size={15} className="fill-gold-500 text-gold-500" />
                ))}
                <span className="ml-2 font-sans text-xs text-charcoal-500">{review.rating}.0</span>
              </div>
              <blockquote className="mt-5 font-serif text-lg italic leading-relaxed text-charcoal-700">
                {review.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient font-serif text-lg text-ivory-50">
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="font-sans text-sm font-medium text-charcoal-800">{review.name}</p>
                  <p className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">{review.location}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
