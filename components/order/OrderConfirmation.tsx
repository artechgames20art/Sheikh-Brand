'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, Send, ArrowRight, Package } from 'lucide-react';
import type { Order } from '@/lib/types';
import { formatPrice, formatDateTime } from '@/lib/format';
import { whatsappLink } from '@/lib/whatsapp';
import { SmartImage } from '@/components/ui/SmartImage';
import { GoldDivider } from '@/components/ui/GoldDivider';

interface OrderConfirmationProps {
  order: Order;
}

const STATUS_FLOW = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

export function OrderConfirmation({ order }: OrderConfirmationProps) {
  const [copied, setCopied] = useState(false);
  const link = whatsappLink(order.whatsappMessage);

  const statusIndex = order.status === 'cancelled' ? -1 : STATUS_FLOW.indexOf(order.status);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(order.whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-gold-50 text-gold-700 shadow-gold"
        >
          <CheckCircle2 size={42} />
        </motion.span>
        <p className="mt-6 font-sans text-[11px] uppercase tracking-ultra text-gold-600">Thank you for your order</p>
        <h1 className="mt-3 font-serif text-4xl text-charcoal-900 md:text-5xl">Your order is confirmed</h1>
        <p className="mt-4 max-w-md font-serif text-lg italic leading-relaxed text-charcoal-500">
          A confirmation has been prepared for WhatsApp. Our concierge will reach out shortly to arrange delivery.
        </p>
        <p className="mt-4 font-sans text-sm text-charcoal-500">
          Order <span className="font-semibold text-gold-700">{order.orderNumber}</span> · {formatDateTime(order.createdAt)}
        </p>
      </motion.div>

      {/* status tracker */}
      <div className="mt-12 rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
        <div className="flex items-center justify-between">
          {STATUS_FLOW.map((status, i) => (
            <div key={status} className="flex flex-1 flex-col items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border font-sans text-[10px] font-medium uppercase transition-all ${
                  i <= statusIndex
                    ? 'border-gold-500 bg-gold-500 text-ivory-50'
                    : 'border-sand-300 text-charcoal-400'
                }`}
              >
                {i < statusIndex ? <CheckCircle2 size={16} /> : i + 1}
              </div>
              <span className={`font-sans text-[10px] uppercase tracking-wider ${i <= statusIndex ? 'text-charcoal-700' : 'text-charcoal-400'}`}>
                {status}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center font-sans text-xs text-charcoal-500">
          {order.status === 'cancelled'
            ? 'This order has been cancelled.'
            : 'Track progress anytime from your order details.'}
        </p>
      </div>

      {/* WhatsApp integration */}
      <div className="mt-8 rounded-2xl border border-gold-500/40 bg-gold-50/60 p-7">
        <div className="flex items-center gap-2.5">
          <Send size={18} className="text-gold-700" />
          <h2 className="font-serif text-xl text-charcoal-800">WhatsApp Order Confirmation</h2>
        </div>
        <p className="mt-3 font-sans text-sm text-charcoal-500">
          {link
            ? 'Your order message is ready to send — open it in WhatsApp to reach our concierge instantly.'
            : 'Your order message is composed below. Copy it, or configure WA_NUMBER in .env to enable a one-click WhatsApp link.'}
        </p>
        <pre className="mt-4 max-h-60 overflow-auto whitespace-pre-wrap rounded-xl bg-white/70 p-5 font-sans text-xs leading-relaxed text-charcoal-700">
          {order.whatsappMessage}
        </pre>
        <div className="mt-5 flex flex-wrap gap-4">
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-green-700 px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-transform hover:-translate-y-0.5"
            >
              <Send size={14} />
              Send via WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/60 px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-gold-700 transition-colors hover:bg-gold-500 hover:text-ivory-50"
          >
            <Copy size={14} />
            {copied ? 'Copied' : 'Copy Message'}
          </button>
        </div>
      </div>

      <GoldDivider className="my-10" />

      {/* order details */}
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-sand-200/70 bg-white p-7">
          <h3 className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Delivery</h3>
          <p className="mt-3 font-serif text-lg text-charcoal-800">{order.customer.fullName}</p>
          <p className="mt-1 font-sans text-sm leading-relaxed text-charcoal-600">
            {order.shipping.address}
            <br />
            {order.shipping.city} {order.shipping.postalCode}, {order.shipping.country}
          </p>
          <p className="mt-3 font-sans text-sm text-charcoal-600">{order.customer.phone}</p>
          <p className="mt-1 font-sans text-sm text-charcoal-600">{order.customer.email}</p>
        </div>
        <div className="rounded-2xl border border-sand-200/70 bg-white p-7">
          <h3 className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Payment & Totals</h3>
          <p className="mt-3 font-serif text-lg text-charcoal-800">{order.paymentMethod}</p>
          <div className="mt-4 space-y-2 font-sans text-sm text-charcoal-600">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{order.shippingCost === 0 ? 'Complimentary' : formatPrice(order.shippingCost)}</span></div>
            <div className="flex justify-between border-t border-sand-200 pt-2 text-base font-medium text-charcoal-800">
              <span>Total</span><span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* items */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-sand-200/70 bg-white">
        {order.items.map((item, i) => (
          <div key={item.lineId} className={`flex items-center gap-4 p-5 ${i > 0 ? 'border-t border-sand-200/70' : ''}`}>
            <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-sand-100">
              <SmartImage src={item.image} alt={item.name} sizes="64px" />
            </div>
            <div className="flex-1">
              <p className="font-serif text-base text-charcoal-800">{item.name}</p>
              <p className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">
                {item.color || 'Standard'} · Qty {item.quantity}
              </p>
            </div>
            <span className="font-sans text-sm font-medium text-gold-700">{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-5">
        <Link
          href="/shop"
          className="group inline-flex items-center gap-2.5 rounded-full bg-charcoal-800 px-12 py-4.5 font-sans text-sm font-medium uppercase tracking-wide2 text-ivory-50 transition-colors hover:bg-gold-600"
        >
          <Package size={15} />
          Continue Shopping
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <Link href="/" className="font-sans text-xs uppercase tracking-widest text-charcoal-500 transition-colors hover:text-gold-700">
          Return to Home
        </Link>
      </div>
    </div>
  );
}
