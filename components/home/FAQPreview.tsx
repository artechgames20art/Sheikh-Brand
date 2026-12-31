'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';

const FAQS = [
  {
    q: 'Are SHEIKH BRAND timepieces genuine luxury watches?',
    a: 'Yes. Every watch is assembled by hand in our workshop, using sapphire crystal, solid gold-plated steel cases and genuine leather straps. Each piece carries a serial number and a two-year international warranty.',
  },
  {
    q: 'How long does shipping take, and is it insured?',
    a: 'Complimentary worldwide shipping is included on every order. Domestic orders within Pakistan arrive within 2–4 business days; international orders typically take 5–10 business days. All shipments are fully tracked and insured.',
  },
  {
    q: 'What is your return and warranty policy?',
    a: 'We offer a 30-day return window on unworn items in original condition. Every timepiece carries a two-year international warranty against manufacturing defects, and our concierge team assists with servicing throughout its life.',
  },
  {
    q: 'Do you offer engraving or gift services?',
    a: 'Yes — selected pieces can be personalised with engraving, and every order is presented in our signature luxury gift packaging. Contact our concierge team via the Contact page to arrange custom requests.',
  },
];

export function FAQPreview() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-8 md:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Questions"
            title="Frequently Asked"
            subtitle="Everything you need to know about our timepieces, shipping and care. If your question is not answered here, our concierge is always at your service."
            align="left"
          />
          <Link
            href="/faq"
            className="mt-8 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wide2 text-gold-700 transition-colors hover:text-gold-800"
          >
            See all questions
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="divide-y divide-sand-200/70 border-y border-sand-200/70">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-serif text-xl text-charcoal-800 md:text-2xl">{faq.q}</span>
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                      isOpen ? 'rotate-45 border-gold-500 bg-gold-500 text-ivory-50' : 'border-sand-300 text-charcoal-500'
                    )}
                  >
                    <Plus size={15} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 font-sans text-sm leading-relaxed text-charcoal-500">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
