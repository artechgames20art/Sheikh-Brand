'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/store/cart';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';
import { SmartImage } from '@/components/ui/SmartImage';

const SHIPPING_THRESHOLD = 15000;
const SHIPPING_FEE = 800;

export function CartDrawer() {
  const { items, isOpen, close, setQuantity, remove, subtotal, clear } = useCart();
  const total = subtotal();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const remaining = Math.max(0, SHIPPING_THRESHOLD - total);
  const progress = Math.min(100, (total / SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-charcoal-900/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 36 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-ivory-50 shadow-2xl"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-sand-200 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={18} className="text-gold-600" />
                <h2 className="font-serif text-2xl text-charcoal-800">Your Cart</h2>
              </div>
              <button type="button" onClick={close} aria-label="Close cart" className="text-charcoal-600 hover:text-gold-700">
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-sand-300 text-charcoal-300">
                  <ShoppingBag size={30} />
                </span>
                <div>
                  <p className="font-serif text-xl text-charcoal-700">Your cart is elegantly empty</p>
                  <p className="mt-2 font-sans text-sm text-charcoal-500">
                    Discover timepieces that define a legacy.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 px-10 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-transform hover:-translate-y-0.5"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              <>
                {/* free shipping progress */}
                <div className="border-b border-sand-200 px-6 py-4">
                  <p className="font-sans text-[11px] tracking-wide uppercase text-charcoal-500">
                    {remaining > 0
                      ? `Add ${formatPrice(remaining)} more for complimentary shipping`
                      : 'You have unlocked complimentary shipping ✦'}
                  </p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-sand-200">
                    <motion.div
                      className="h-full rounded-full bg-gold-gradient"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>

                {/* items */}
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.lineId}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4 border-b border-sand-200/60 py-4"
                      >
                        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-sand-100">
                          <SmartImage src={item.image} alt={item.name} sizes="120px" />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between gap-2">
                            <p className="font-serif text-base leading-tight text-charcoal-800">{item.name}</p>
                            <button type="button" onClick={() => remove(item.lineId)} aria-label="Remove item" className="text-charcoal-400 transition-colors hover:text-gold-600">
                              <Trash2 size={15} />
                            </button>
                          </div>
                          {item.color && (
                            <p className="mt-0.5 font-sans text-[11px] uppercase tracking-wider text-charcoal-500">
                              {item.color}
                            </p>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-1 rounded-full border border-sand-300 bg-white">
                              <button type="button" onClick={() => setQuantity(item.lineId, item.quantity - 1)} aria-label="Decrease quantity" className="flex h-7 w-7 items-center justify-center text-charcoal-600 hover:text-gold-700">
                                <Minus size={13} />
                              </button>
                              <span className="w-6 text-center font-sans text-sm text-charcoal-800">{item.quantity}</span>
                              <button type="button" onClick={() => setQuantity(item.lineId, item.quantity + 1)} aria-label="Increase quantity" className="flex h-7 w-7 items-center justify-center text-charcoal-600 hover:text-gold-700">
                                <Plus size={13} />
                              </button>
                            </div>
                            <span className="font-sans text-sm font-medium text-gold-700">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  <button type="button" onClick={clear} className="mt-4 font-sans text-[11px] uppercase tracking-widest text-charcoal-400 hover:text-gold-600">
                    Clear cart
                  </button>
                </div>

                {/* footer */}
                <div className="border-t border-sand-200 px-6 py-5">
                  <div className="flex items-center justify-between py-2">
                    <span className="font-sans text-xs uppercase tracking-widest text-charcoal-500">Subtotal</span>
                    <span className="font-serif text-xl text-charcoal-800">{formatPrice(total)}</span>
                  </div>
                  <p className="font-sans text-[11px] text-charcoal-400">
                    Shipping & taxes calculated at checkout.
                  </p>
                  <Link href="/checkout" onClick={close} className={cn('mt-4 block')}>
                    <span className="block w-full rounded-full bg-charcoal-800 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-colors hover:bg-charcoal-900">
                      Proceed to Checkout
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={close}
                    className="mt-2 w-full py-2.5 font-sans text-[11px] uppercase tracking-widest text-charcoal-500 hover:text-gold-700"
                  >
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
