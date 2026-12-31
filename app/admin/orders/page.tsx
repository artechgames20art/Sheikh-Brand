'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Eye } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { formatPrice, formatDateTime } from '@/lib/format';
import type { Order, OrderStatus } from '@/lib/types';
import { cn } from '@/lib/cn';

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: 'bg-sand-100 text-charcoal-600',
  confirmed: 'bg-gold-500/15 text-gold-700',
  processing: 'bg-blue-50 text-blue-600',
  shipped: 'bg-indigo-50 text-indigo-600',
  delivered: 'bg-green-50 text-green-700',
  cancelled: 'bg-red-50 text-red-600',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    fetch('/api/orders')
      .then((r) => r.json())
      .then((data) => setOrders(data.orders as Order[]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <AdminShell title="Orders" subtitle={`${orders.length} orders placed`}>
      {loading ? (
        <div className="py-16 text-center font-sans text-sm text-charcoal-500">Loading orders…</div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-sand-300 bg-white py-20 text-center">
          <ShoppingCart size={28} className="text-charcoal-300" />
          <p className="font-serif text-xl text-charcoal-700">No orders yet</p>
          <p className="font-sans text-sm text-charcoal-500">Orders from the storefront will appear here.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-sand-200/70 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left">
              <thead>
                <tr className="border-b border-sand-200/70 bg-ivory-100">
                  {['Order', 'Customer', 'Date', 'Items', 'Total', 'Status', 'Action'].map((h) => (
                    <th key={h} className="px-6 py-4 font-sans text-[10px] uppercase tracking-widest text-charcoal-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-200/70">
                {orders.map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-sand-100/50">
                    <td className="px-6 py-4 font-sans text-sm font-medium text-charcoal-800">{order.orderNumber}</td>
                    <td className="px-6 py-4">
                      <p className="font-sans text-sm text-charcoal-700">{order.customer.fullName}</p>
                      <p className="font-sans text-[11px] text-charcoal-500">{order.customer.phone}</p>
                    </td>
                    <td className="px-6 py-4 font-sans text-xs text-charcoal-500">{formatDateTime(order.createdAt)}</td>
                    <td className="px-6 py-4 font-sans text-sm text-charcoal-600">
                      {order.items.reduce((sum, i) => sum + i.quantity, 0)}
                    </td>
                    <td className="px-6 py-4 font-sans text-sm font-medium text-gold-700">{formatPrice(order.total)}</td>
                    <td className="px-6 py-4">
                      <span className={cn('rounded-full px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-wider', STATUS_STYLES[order.status])}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-sand-300 px-4 py-1.5 font-sans text-[10px] uppercase tracking-widest text-charcoal-600 transition-colors hover:border-gold-500 hover:text-gold-700"
                      >
                        <Eye size={12} />
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
