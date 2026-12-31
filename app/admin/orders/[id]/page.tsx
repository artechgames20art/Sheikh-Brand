'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send, Copy, Check } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { formatPrice, formatDateTime } from '@/lib/format';
import { whatsappLink } from '@/lib/whatsapp';
import type { Order, OrderStatus } from '@/lib/types';
import { cn } from '@/lib/cn';
import { SmartImage } from '@/components/ui/SmartImage';

const STATUSES: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const load = () => {
    fetch(`/api/orders/${params.id}`)
      .then((r) => r.json())
      .then((data) => setOrder(data.order as Order))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  const updateStatus = async (status: OrderStatus) => {
    const res = await fetch(`/api/orders/${params.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) load();
  };

  const copyMessage = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  if (loading) return <div className="py-20 text-center font-sans text-sm text-charcoal-500">Loading order…</div>;
  if (!order) return <div className="py-20 text-center font-sans text-sm text-charcoal-500">Order not found.</div>;

  const waLink = whatsappLink(order.whatsappMessage);

  return (
    <AdminShell title={`Order ${order.orderNumber}`} subtitle={`Placed ${formatDateTime(order.createdAt)}`}>
      <div className="mb-6">
        <Link href="/admin/orders" className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal-500 hover:text-gold-700">
          <ArrowLeft size={14} />
          Back to Orders
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          {/* items */}
          <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
            <h2 className="font-serif text-xl text-charcoal-800">Order Items</h2>
            <div className="mt-5 divide-y divide-sand-200/70">
              {order.items.map((item) => (
                <div key={item.lineId} className="flex items-center gap-4 py-4">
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
            <div className="mt-5 space-y-2 border-t border-sand-200/70 pt-5 font-sans text-sm text-charcoal-600">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{order.shippingCost === 0 ? 'Complimentary' : formatPrice(order.shippingCost)}</span></div>
              <div className="flex justify-between text-base font-medium text-charcoal-800"><span>Total</span><span>{formatPrice(order.total)}</span></div>
            </div>
          </section>

          {/* customer & delivery */}
          <div className="grid gap-8 md:grid-cols-2">
            <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
              <h2 className="font-serif text-xl text-charcoal-800">Customer</h2>
              <p className="mt-4 font-serif text-lg text-charcoal-800">{order.customer.fullName}</p>
              <p className="mt-1 font-sans text-sm text-charcoal-600">{order.customer.phone}</p>
              <p className="font-sans text-sm text-charcoal-600">{order.customer.email}</p>
            </section>
            <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
              <h2 className="font-serif text-xl text-charcoal-800">Delivery</h2>
              <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal-600">
                {order.shipping.address}
                <br />
                {order.shipping.city} {order.shipping.postalCode}, {order.shipping.country}
              </p>
              {order.shipping.notes && (
                <p className="mt-3 rounded-lg bg-sand-100 px-3 py-2 font-sans text-xs italic text-charcoal-500">
                  “{order.shipping.notes}”
                </p>
              )}
              <p className="mt-3 font-sans text-sm text-charcoal-600">Payment: {order.paymentMethod}</p>
            </section>
          </div>
        </div>

        <div className="space-y-8">
          {/* status management */}
          <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
            <h2 className="font-serif text-xl text-charcoal-800">Order Status</h2>
            <p className="mt-2 font-sans text-xs text-charcoal-500">Updates are reflected on the customer's order page.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => updateStatus(status)}
                  className={cn(
                    'rounded-full border px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-widest transition-all',
                    order.status === status
                      ? 'border-gold-500 bg-gold-500 text-ivory-50 shadow-gold'
                      : 'border-sand-300 text-charcoal-600 hover:border-gold-500 hover:text-gold-700'
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </section>

          {/* WhatsApp */}
          <section className="rounded-2xl border border-gold-500/40 bg-gold-50/50 p-7">
            <div className="flex items-center gap-2.5">
              <Send size={18} className="text-gold-700" />
              <h2 className="font-serif text-xl text-charcoal-800">WhatsApp Message</h2>
            </div>
            <p className="mt-2 font-sans text-xs text-charcoal-500">
              {order.whatsappSent ? 'Dispatched automatically to the configured webhook.' : 'Send the composed message to the customer via WhatsApp.'}
            </p>
            <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl bg-white/80 p-4 font-sans text-[11px] leading-relaxed text-charcoal-700">
              {order.whatsappMessage}
            </pre>
            <div className="mt-4 flex flex-wrap gap-3">
              {waLink && (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-green-700 px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-widest text-ivory-50 transition-transform hover:-translate-y-0.5"
                >
                  <Send size={13} />
                  Open in WhatsApp
                </a>
              )}
              <button
                type="button"
                onClick={copyMessage}
                className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/60 px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-widest text-gold-700 transition-colors hover:bg-gold-500 hover:text-ivory-50"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
