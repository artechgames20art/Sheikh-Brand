'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, HelpCircle } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

const FAQS = [
  {
    q: 'Are SHEIKH BRAND timepieces genuine luxury watches?',
    a: 'Yes. Every watch is assembled by hand in our Lahore workshop using sapphire crystal, solid gold-plated steel cases and genuine leather straps. Each piece carries a unique serial number and a two-year international warranty.',
  },
  {
    q: 'How long does shipping take, and is it insured?',
    a: 'Complimentary worldwide shipping is included on every order. Domestic orders within Pakistan typically arrive within 2–4 business days; international orders take 5–10 business days. All shipments are fully tracked and insured.',
  },
  {
    q: 'How does the checkout and WhatsApp order integration work?',
    a: 'When you place an order, it is recorded instantly in our system and a confirmation message — with your order number, items and delivery details — is composed for WhatsApp. If a WhatsApp webhook is configured, the message is sent automatically; otherwise you can send it from the confirmation page with one tap.',
  },
  {
    q: 'What is your return and warranty policy?',
    a: 'We offer a 30-day return window on unworn items in their original condition. Every timepiece carries a two-year international warranty against manufacturing defects, and our concierge assists with servicing throughout its life.',
  },
  {
    q: 'Do you offer engraving or gift services?',
    a: 'Yes. Selected pieces can be personalised with engraving, and every order is presented in our signature luxury gift packaging. Contact our concierge via the Contact page to arrange custom requests.',
  },
  {
    q: 'How can I track my order?',
    a: 'Once your order is confirmed, its status — pending, confirmed, processing, shipped and delivered — is visible on your order confirmation page and can be updated by our team. You can also reach the concierge on WhatsApp at any time for live updates.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'We offer Cash on Delivery across our markets, plus a demo card checkout for seamless ordering. Your order is confirmed immediately either way, and payment instructions are included in your WhatsApp confirmation.',
  },
  {
    q: 'How do I care for my timepiece?',
    a: 'Keep your watch away from extreme magnets, heat and chemicals. Wipe the case with a soft cloth, condition leather straps regularly, and have the piece serviced every 3–4 years by our workshop. Our concierge can arrange this at any time.',
  },
];

export function FAQContent() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      <section className="border-b border-sand-200/70 bg-ivory-sheen py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 text-center md:px-8">
          <SectionHeading
            eyebrow="Support"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about ordering, shipping, care and warranty with SHEIKH BRAND."
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={Math.min(i, 4) * 0.05}>
                <div className="overflow-hidden rounded-2xl border bg-white transition-colors" style={{ borderColor: isOpen ? 'rgba(205,160,67,0.5)' : 'rgba(220,204,178,0.5)' }}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 p-6 text-left"
                  >
                    <span className="flex items-center gap-4">
                      <HelpCircle size={18} className={cn('shrink-0', isOpen ? 'text-gold-600' : 'text-charcoal-400')} />
                      <span className="font-serif text-lg text-charcoal-800 md:text-xl">{faq.q}</span>
                    </span>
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
                        <p className="px-6 pb-6 pl-[4.25rem] font-sans text-sm leading-relaxed text-charcoal-500">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12">
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-gold-500/40 bg-gold-50/60 p-10 text-center">
            <h2 className="font-serif text-3xl text-charcoal-800">Still have questions?</h2>
            <p className="max-w-md font-sans text-sm text-charcoal-500">
              Our concierge is personally available to assist with any enquiry — large or small.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-charcoal-800 px-10 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-colors hover:bg-gold-600"
            >
              Contact the Concierge
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
