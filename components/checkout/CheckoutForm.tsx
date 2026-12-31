'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShoppingBag,
  CreditCard,
  Wallet,
  Truck,
  Loader2,
} from 'lucide-react';
import { useCart } from '@/store/cart';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';
import { SmartImage } from '@/components/ui/SmartImage';
import type { Order } from '@/lib/types';

const SHIPPING_THRESHOLD = 15000;
const SHIPPING_FEE = 800;

const STEPS = ['Information', 'Shipping', 'Summary'] as const;
type Step = (typeof STEPS)[number];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  notes: string;
  paymentMethod: string;
}

const EMPTY: FormState = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'Pakistan',
  notes: '',
  paymentMethod: 'cod',
};

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, clear } = useCart();
  const [step, setStep] = useState<Step>('Information');
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);

  const total = subtotal();
  const shippingCost = total >= SHIPPING_THRESHOLD || total === 0 ? 0 : SHIPPING_FEE;
  const grandTotal = total + shippingCost;

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!/^[0-9+\-\s]{6,}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    if (!form.address.trim()) e.address = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.postalCode.trim()) e.postalCode = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 'Information' && validateStep1()) setStep('Shipping');
    if (step === 'Shipping' && validateStep2()) setStep('Summary');
  };
  const back = () => setStep(step === 'Information' ? 'Information' : step === 'Shipping' ? 'Information' : 'Shipping');

  const placeOrder = async () => {
    setSubmitting(true);
    setFailed(false);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, color: i.color, quantity: i.quantity })),
          customer: { fullName: form.fullName, email: form.email, phone: form.phone },
          shipping: {
            address: form.address,
            city: form.city,
            postalCode: form.postalCode,
            country: form.country,
            notes: form.notes,
          },
          paymentMethod:
            form.paymentMethod === 'card' ? 'Card (Demo)' : 'Cash on Delivery',
        }),
      });
      if (!res.ok) throw new Error('failed');
      const { order } = (await res.json()) as { order: Order };
      clear();
      router.push(`/order/${order.id}`);
    } catch {
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0 && step !== 'Summary') {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 py-32 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full border border-sand-300 text-charcoal-300">
          <ShoppingBag size={28} />
        </span>
        <p className="font-serif text-3xl text-charcoal-800">Your cart is empty</p>
        <p className="font-sans text-sm text-charcoal-500">Add a piece to the collection before checking out.</p>
        <Link
          href="/shop"
          className="rounded-full bg-charcoal-800 px-10 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-colors hover:bg-gold-600"
        >
          Browse the Collection
        </Link>
      </div>
    );
  }

  const stepIndex = STEPS.indexOf(step);

  const fieldClass = (key: string) =>
    cn(
      'w-full rounded-xl border bg-white px-5 py-3.5 font-sans text-sm text-charcoal-800 placeholder:text-charcoal-400 focus:outline-none focus:ring-2',
      errors[key] ? 'border-red-400 focus:ring-red-400/30' : 'border-sand-300 focus:border-gold-500 focus:ring-gold-500/25'
    );

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-8">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-8 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal-500 transition-colors hover:text-gold-700"
      >
        <ArrowLeft size={14} />
        Back
      </button>

      {/* stepper */}
      <div className="mb-12 flex items-center gap-3">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-3">
            <div
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-sans text-xs font-medium transition-all',
                i <= stepIndex
                  ? 'border-gold-500 bg-gold-500 text-ivory-50'
                  : 'border-sand-300 text-charcoal-400'
              )}
            >
              {i < stepIndex ? <Check size={14} /> : i + 1}
            </div>
            <span
              className={cn(
                'hidden font-sans text-[11px] uppercase tracking-widest sm:block',
                i <= stepIndex ? 'text-charcoal-800' : 'text-charcoal-400'
              )}
            >
              {label}
            </span>
            {i < STEPS.length - 1 && <span className="h-px flex-1 bg-sand-200" />}
          </div>
        ))}
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        {/* form column */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              {step === 'Information' && (
                <section>
                  <h2 className="font-serif text-3xl text-charcoal-800">Customer Information</h2>
                  <p className="mt-2 font-sans text-sm text-charcoal-500">
                    Tell us who the collection is for — we will keep you informed at every step.
                  </p>
                  <div className="mt-8 space-y-5">
                    <div>
                      <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Full Name</label>
                      <input className={`mt-2 ${fieldClass('fullName')}`} value={form.fullName} onChange={(e) => set('fullName', e.target.value)} placeholder="Your name" />
                      {errors.fullName && <p className="mt-1 font-sans text-xs text-red-500">{errors.fullName}</p>}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Email</label>
                        <input className={`mt-2 ${fieldClass('email')}`} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" />
                        {errors.email && <p className="mt-1 font-sans text-xs text-red-500">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Phone (WhatsApp)</label>
                        <input className={`mt-2 ${fieldClass('phone')}`} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+92 3XX XXXXXXX" />
                        {errors.phone && <p className="mt-1 font-sans text-xs text-red-500">{errors.phone}</p>}
                      </div>
                    </div>
                  </div>
                  <div className="mt-10">
                    <button type="button" onClick={next} className="inline-flex items-center gap-2.5 rounded-full bg-charcoal-800 px-10 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-colors hover:bg-gold-600">
                      Continue to Shipping <ArrowRight size={14} />
                    </button>
                  </div>
                </section>
              )}

              {step === 'Shipping' && (
                <section>
                  <h2 className="font-serif text-3xl text-charcoal-800">Shipping Address</h2>
                  <p className="mt-2 font-sans text-sm text-charcoal-500">
                    Where should we deliver your pieces? Complimentary shipping is included.
                  </p>
                  <div className="mt-8 space-y-5">
                    <div>
                      <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Address</label>
                      <input className={`mt-2 ${fieldClass('address')}`} value={form.address} onChange={(e) => set('address', e.target.value)} placeholder="House no, street, area" />
                      {errors.address && <p className="mt-1 font-sans text-xs text-red-500">{errors.address}</p>}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">City</label>
                        <input className={`mt-2 ${fieldClass('city')}`} value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="Lahore" />
                        {errors.city && <p className="mt-1 font-sans text-xs text-red-500">{errors.city}</p>}
                      </div>
                      <div>
                        <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Postal Code</label>
                        <input className={`mt-2 ${fieldClass('postalCode')}`} value={form.postalCode} onChange={(e) => set('postalCode', e.target.value)} placeholder="54000" />
                        {errors.postalCode && <p className="mt-1 font-sans text-xs text-red-500">{errors.postalCode}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Country</label>
                      <input className={`mt-2 ${fieldClass('country')}`} value={form.country} onChange={(e) => set('country', e.target.value)} />
                    </div>
                    <div>
                      <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Delivery Notes (optional)</label>
                      <textarea className={`mt-2 ${fieldClass('notes')} min-h-[72px] resize-none`} value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Instructions for our delivery partner" />
                    </div>

                    <div>
                      <p className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Payment Method</p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => set('paymentMethod', 'cod')}
                          className={cn(
                            'flex items-center gap-3 rounded-xl border p-4 text-left transition-all',
                            form.paymentMethod === 'cod' ? 'border-gold-500 bg-gold-50' : 'border-sand-300 hover:border-gold-400'
                          )}
                        >
                          <Wallet size={18} className="text-gold-700" />
                          <div>
                            <p className="font-sans text-sm text-charcoal-800">Cash on Delivery</p>
                            <p className="font-sans text-[11px] text-charcoal-500">Pay when your order arrives</p>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => set('paymentMethod', 'card')}
                          className={cn(
                            'flex items-center gap-3 rounded-xl border p-4 text-left transition-all',
                            form.paymentMethod === 'card' ? 'border-gold-500 bg-gold-50' : 'border-sand-300 hover:border-gold-400'
                          )}
                        >
                          <CreditCard size={18} className="text-gold-700" />
                          <div>
                            <p className="font-sans text-sm text-charcoal-800">Card Payment</p>
                            <p className="font-sans text-[11px] text-charcoal-500">Demo checkout — no charge</p>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-10 flex items-center gap-4">
                    <button type="button" onClick={back} className="inline-flex items-center gap-2.5 rounded-full border border-sand-300 px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-charcoal-600 transition-colors hover:border-gold-500 hover:text-gold-700">
                      <ArrowLeft size={14} /> Back
                    </button>
                    <button type="button" onClick={next} className="inline-flex items-center gap-2.5 rounded-full bg-charcoal-800 px-10 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-colors hover:bg-gold-600">
                      Review Order <ArrowRight size={14} />
                    </button>
                  </div>
                </section>
              )}

              {step === 'Summary' && (
                <section>
                  <h2 className="font-serif text-3xl text-charcoal-800">Order Summary</h2>
                  <p className="mt-2 font-sans text-sm text-charcoal-500">
                    Review your order before it is placed. A confirmation will be sent via WhatsApp.
                  </p>

                  <div className="mt-8 overflow-hidden rounded-2xl border border-sand-200/70">
                    {items.map((item, i) => (
                      <div key={item.lineId} className={cn('flex gap-4 p-5', i > 0 && 'border-t border-sand-200/70')}>
                        <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-sand-100">
                          <SmartImage src={item.image} alt={item.name} sizes="64px" />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <p className="font-serif text-base text-charcoal-800">{item.name}</p>
                          <p className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">
                            {item.color || 'Standard'} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-sans text-sm font-medium text-gold-700">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl border border-sand-200/70 bg-ivory-100 p-6">
                    <h3 className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Delivery</h3>
                    <p className="mt-2 font-sans text-sm text-charcoal-700">
                      {form.address}, {form.city} {form.postalCode}, {form.country}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-sans text-xs text-charcoal-500">
                      <Truck size={12} className="text-gold-600" />
                      Complimentary tracked & insured shipping
                    </p>
                  </div>

                  {failed && (
                    <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 font-sans text-sm text-red-600">
                      We could not place your order. Please try again.
                    </p>
                  )}

                  <div className="mt-8 flex items-center gap-4">
                    <button type="button" onClick={back} className="inline-flex items-center gap-2.5 rounded-full border border-sand-300 px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-charcoal-600 transition-colors hover:border-gold-500 hover:text-gold-700">
                      <ArrowLeft size={14} /> Back
                    </button>
                    <button
                      type="button"
                      onClick={placeOrder}
                      disabled={submitting}
                      className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 px-12 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 shadow-gold transition-all hover:-translate-y-0.5 disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={14} className="animate-spin" /> Placing Order…
                        </>
                      ) : (
                        <>
                          <Check size={14} /> Place Order · {formatPrice(grandTotal)}
                        </>
                      )}
                    </button>
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* summary panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
            <h3 className="font-serif text-xl text-charcoal-800">Order Summary</h3>
            <div className="mt-6 space-y-3">
              <div className="flex justify-between font-sans text-sm text-charcoal-600">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between font-sans text-sm text-charcoal-600">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}</span>
              </div>
              <div className="flex justify-between font-sans text-sm text-charcoal-600">
                <span>Estimated tax</span>
                <span>Included</span>
              </div>
            </div>
            <div className="mt-5 flex justify-between border-t border-sand-200 pt-5">
              <span className="font-serif text-lg text-charcoal-800">Total</span>
              <span className="font-serif text-2xl text-gold-700">{formatPrice(grandTotal)}</span>
            </div>
            <p className="mt-4 flex items-center gap-1.5 font-sans text-[11px] leading-relaxed text-charcoal-500">
              <Truck size={12} className="shrink-0 text-gold-600" />
              Free shipping over {formatPrice(SHIPPING_THRESHOLD)}. Secure, tracked delivery worldwide.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
