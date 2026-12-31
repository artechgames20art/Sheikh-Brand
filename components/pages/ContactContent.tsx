'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';
import { WA_NUMBER } from '@/lib/whatsapp';

const CONTACT_INFO = [
  { icon: MapPin, label: 'Flagship', value: 'The Heritage Gallery, Liberty Area, Lahore, Pakistan' },
  { icon: Phone, label: 'Concierge', value: '+92 300 1234567' },
  { icon: Mail, label: 'Email', value: 'concierge@sheikhbrand.example' },
  { icon: Clock, label: 'Gallery Hours', value: 'Mon – Sat · 10:00 – 20:00' },
];

export function ContactContent() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    setSent(true);
    window.setTimeout(() => setSent(false), 6000);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  const whatsappHref = form.message
    ? `https://wa.me/${WA_NUMBER?.replace(/[^0-9]/g, '') || ''}?text=${encodeURIComponent(
        `SHEIKH BRAND enquiry from ${form.name}${form.phone ? ` (${form.phone})` : ''}:\n${form.message}`
      )}`
    : '';

  return (
    <div>
      <section className="border-b border-sand-200/70 bg-ivory-sheen py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 text-center md:px-8">
          <SectionHeading
            eyebrow="Concierge"
            title="We Are Here to Help"
            subtitle="Our concierge team is at your service — for orders, bespoke requests, servicing and care."
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          {/* info */}
          <div className="flex flex-col gap-5">
            {CONTACT_INFO.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <div className="flex items-center gap-5 rounded-2xl border border-sand-200/70 bg-white p-6 shadow-soft">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-700">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <p className="font-sans text-[11px] uppercase tracking-widest text-charcoal-500">{item.label}</p>
                    <p className="mt-1 font-serif text-lg text-charcoal-800">{item.value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="relative mt-auto overflow-hidden rounded-2xl border border-sand-200/70 bg-gradient-to-br from-gold-100 to-sand-100 p-8">
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, rgba(205,160,67,0.25) 0 1px, transparent 1px 44px), repeating-linear-gradient(90deg, rgba(205,160,67,0.25) 0 1px, transparent 1px 44px)',
                  }}
                />
                <div className="relative flex items-center gap-3">
                  <MessageCircle size={20} className="text-gold-700" />
                  <p className="font-serif text-xl text-charcoal-800">Prefer a direct message?</p>
                </div>
                <p className="relative mt-2 font-sans text-sm text-charcoal-600">
                  Reach our concierge instantly on WhatsApp for order support and bespoke enquiries.
                </p>
                {WA_NUMBER && (
                  <a
                    href={`https://wa.me/${WA_NUMBER.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello SHEIKH BRAND, I would like to enquire about your collection.')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="relative mt-5 inline-flex items-center gap-2.5 rounded-full bg-green-700 px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-transform hover:-translate-y-0.5"
                  >
                    <Send size={13} />
                    Message on WhatsApp
                  </a>
                )}
              </div>
            </Reveal>
          </div>

          {/* form */}
          <div className="rounded-3xl border border-sand-200/70 bg-white p-8 shadow-soft-lg md:p-12">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center gap-6 text-center"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold-50 text-gold-700 shadow-gold">
                    <CheckCircle2 size={40} />
                  </span>
                  <div>
                    <h2 className="font-serif text-3xl text-charcoal-800">Message received</h2>
                    <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-charcoal-500">
                      Thank you for reaching out. Our concierge will respond within one business day.
                    </p>
                  </div>
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full bg-green-700 px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-transform hover:-translate-y-0.5"
                    >
                      <Send size={13} />
                      Open in WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="font-sans text-xs uppercase tracking-widest text-charcoal-500 hover:text-gold-700"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={submit}
                  className="space-y-5"
                >
                  <h2 className="font-serif text-3xl text-charcoal-800">Send a Message</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Full Name</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className={cn('mt-2 w-full rounded-xl border border-sand-300 bg-white px-5 py-3.5 font-sans text-sm text-charcoal-800 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25')}
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Phone</label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+92 3XX XXXXXXX"
                        className={cn('mt-2 w-full rounded-xl border border-sand-300 bg-white px-5 py-3.5 font-sans text-sm text-charcoal-800 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25')}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={cn('mt-2 w-full rounded-xl border border-sand-300 bg-white px-5 py-3.5 font-sans text-sm text-charcoal-800 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25')}
                    />
                  </div>
                  <div>
                    <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us how we can assist — orders, bespoke requests or care."
                      className={cn('mt-2 w-full resize-none rounded-xl border border-sand-300 bg-white px-5 py-3.5 font-sans text-sm text-charcoal-800 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25')}
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 shadow-gold transition-transform hover:-translate-y-0.5"
                  >
                    <Send size={14} />
                    Send Message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
