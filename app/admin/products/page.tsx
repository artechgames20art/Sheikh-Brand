'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Package, Star } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { formatPrice } from '@/lib/format';
import type { Category, Product } from '@/lib/types';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    Promise.all([
      fetch('/api/products').then((r) => r.json()),
      fetch('/api/categories').then((r) => r.json()),
    ])
      .then(([pRes, cRes]) => {
        setProducts(pRes.products as Product[]);
        setCategories(cRes.categories as Category[]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) load();
  };

  const toggleFeatured = async (product: Product) => {
    const res = await fetch(`/api/products/${product.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ featured: !product.featured }),
    });
    if (res.ok) load();
  };

  const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;

  return (
    <AdminShell title="Products" subtitle={`${products.length} pieces in the catalogue`}>
      <div className="mb-6 flex justify-end">
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 shadow-gold transition-transform hover:-translate-y-0.5"
        >
          <Plus size={14} />
          Add Product
        </Link>
      </div>

      {loading ? (
        <div className="py-16 text-center font-sans text-sm text-charcoal-500">Loading products…</div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-sand-200/70 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="border-b border-sand-200/70 bg-ivory-100">
                  {['Product', 'Category', 'Price', 'Stock', 'Flags', 'Rating', 'Actions'].map((h) => (
                    <th key={h} className="px-6 py-4 font-sans text-[10px] uppercase tracking-widest text-charcoal-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-200/70">
                {products.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-sand-100/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]} alt={p.name} className="h-12 w-10 shrink-0 rounded-lg object-cover" />
                        <span className="font-serif text-base text-charcoal-800">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-sans text-sm text-charcoal-600">{categoryName(p.category)}</td>
                    <td className="px-6 py-4 font-sans text-sm font-medium text-gold-700">{formatPrice(p.price)}</td>
                    <td className="px-6 py-4 font-sans text-sm text-charcoal-600">{p.stock}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {p.featured && <span className="rounded-full bg-gold-500/15 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-gold-700">Featured</span>}
                        {p.isNew && <span className="rounded-full bg-charcoal-800/10 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-charcoal-600">New</span>}
                        {p.isBestSeller && <span className="rounded-full bg-charcoal-800/10 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-charcoal-600">Best</span>}
                        {p.isExclusive && <span className="rounded-full bg-charcoal-800/10 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-charcoal-600">Exclusive</span>}
                        {p.has3D && <span className="rounded-full bg-charcoal-800/10 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-charcoal-600">3D</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 font-sans text-xs text-charcoal-600">
                        <Star size={12} className="fill-gold-500 text-gold-500" />
                        {p.rating}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleFeatured(p)}
                          title={p.featured ? 'Unfeature' : 'Feature'}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-sand-300 text-charcoal-500 transition-colors hover:border-gold-500 hover:text-gold-700"
                        >
                          <Package size={14} />
                        </button>
                        <Link
                          href={`/admin/products/${p.id}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-sand-300 text-charcoal-500 transition-colors hover:border-gold-500 hover:text-gold-700"
                          aria-label="Edit product"
                        >
                          <Pencil size={14} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => remove(p.id, p.name)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-sand-300 text-charcoal-500 transition-colors hover:border-red-400 hover:text-red-500"
                          aria-label="Delete product"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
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
