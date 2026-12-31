'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ShoppingCart, TrendingUp, Users, ArrowUpRight } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { formatPrice, formatDateTime } from '@/lib/format';
import type { Order, Product } from '@/lib/types';

interface Stats {
  productCount: number;
  orderCount: number;
  revenue: number;
  avgOrder: number;
}

export default function AdminDashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [pRes, oRes] = await Promise.all([
        fetch('/api/products').then((r) => r.json()),
        fetch('/api/orders').then((r) => r.json()),
      ]);
      setProducts(pRes.products as Product[]);
      setOrders(oRes.orders as Order[]);
      setLoading(false);
    };
    load().catch(() => setLoading(false));
  }, []);

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const stats: Stats = {
    productCount: products.length,
    orderCount: orders.length,
    revenue,
    avgOrder: orders.length ? Math.round(revenue / orders.length) : 0,
  };

  const cards = [
    { label: 'Total Revenue', value: formatPrice(stats.revenue), icon: TrendingUp },
    { label: 'Orders', value: stats.orderCount, icon: ShoppingCart },
    { label: 'Products', value: stats.productCount, icon: Package },
    { label: 'Avg. Order Value', value: formatPrice(stats.avgOrder), icon: Users },
  ];

  return (
    <AdminShell title="Dashboard" subtitle="A snapshot of your store">
      {loading ? (
        <div className="py-20 text-center font-sans text-sm text-charcoal-500">Loading store data…</div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => (
              <div key={card.label} className="rounded-2xl border border-sand-200/70 bg-white p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-50 text-gold-700">
                    <card.icon size={18} />
                  </span>
                  <ArrowUpRight size={16} className="text-charcoal-300" />
                </div>
                <p className="mt-5 font-serif text-3xl text-charcoal-800">{card.value}</p>
                <p className="mt-1 font-sans text-[11px] uppercase tracking-widest text-charcoal-500">{card.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            {/* recent orders */}
            <div className="rounded-2xl border border-sand-200/70 bg-white shadow-soft">
              <div className="flex items-center justify-between border-b border-sand-200/70 px-6 py-5">
                <h2 className="font-serif text-xl text-charcoal-800">Recent Orders</h2>
                <Link href="/admin/orders" className="font-sans text-[11px] uppercase tracking-widest text-gold-700 hover:text-gold-800">
                  View all
                </Link>
              </div>
              {orders.length === 0 ? (
                <p className="px-6 py-10 text-center font-sans text-sm text-charcoal-500">No orders yet.</p>
              ) : (
                <div className="divide-y divide-sand-200/70">
                  {orders.slice(0, 6).map((order) => (
                    <Link
                      key={order.id}
                      href={`/admin/orders/${order.id}`}
                      className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-sand-100/60"
                    >
                      <div>
                        <p className="font-sans text-sm font-medium text-charcoal-800">{order.orderNumber}</p>
                        <p className="font-sans text-[11px] text-charcoal-500">
                          {order.customer.fullName} · {formatDateTime(order.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-sans text-sm font-medium text-gold-700">{formatPrice(order.total)}</p>
                        <span className="rounded-full bg-sand-100 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-charcoal-500">
                          {order.status}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* quick actions + low stock */}
            <div className="space-y-8">
              <div className="rounded-2xl border border-sand-200/70 bg-white p-6 shadow-soft">
                <h2 className="font-serif text-xl text-charcoal-800">Quick Actions</h2>
                <div className="mt-4 space-y-3">
                  <Link href="/admin/products/new" className="flex items-center justify-between rounded-xl bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 px-5 py-4 font-sans text-xs font-medium uppercase tracking-wider text-ivory-50 transition-transform hover:-translate-y-0.5">
                    Add New Product
                    <ArrowUpRight size={15} />
                  </Link>
                  <Link href="/admin/products" className="flex items-center justify-between rounded-xl border border-sand-300 px-5 py-4 font-sans text-xs font-medium uppercase tracking-wider text-charcoal-700 transition-colors hover:border-gold-500 hover:text-gold-700">
                    Manage Products
                    <ArrowUpRight size={15} />
                  </Link>
                  <Link href="/admin/categories" className="flex items-center justify-between rounded-xl border border-sand-300 px-5 py-4 font-sans text-xs font-medium uppercase tracking-wider text-charcoal-700 transition-colors hover:border-gold-500 hover:text-gold-700">
                    Manage Categories
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-sand-200/70 bg-white p-6 shadow-soft">
                <h2 className="font-serif text-xl text-charcoal-800">Low Stock</h2>
                <div className="mt-4 space-y-3">
                  {products
                    .filter((p) => p.stock <= 12)
                    .slice(0, 5)
                    .map((p) => (
                      <div key={p.id} className="flex items-center justify-between">
                        <span className="font-sans text-sm text-charcoal-700">{p.name}</span>
                        <span className={`rounded-full px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider ${p.stock <= 5 ? 'bg-red-50 text-red-600' : 'bg-gold-50 text-gold-700'}`}>
                          {p.stock} left
                        </span>
                      </div>
                    ))}
                  {products.filter((p) => p.stock <= 12).length === 0 && (
                    <p className="font-sans text-sm text-charcoal-500">All products are well stocked.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </AdminShell>
  );
}
