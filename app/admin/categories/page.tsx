'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Tags, Loader2 } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import type { Category } from '@/lib/types';
import { cn } from '@/lib/cn';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then((data) => setCategories(data.categories as Category[]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    });
    if (res.ok) {
      setName('');
      setDescription('');
      load();
    }
    setSaving(false);
  };

  const remove = async (category: Category) => {
    if (!window.confirm(`Delete category "${category.name}"? Products will keep their category reference.`)) return;
    const res = await fetch(`/api/categories/${category.id}`, { method: 'DELETE' });
    if (res.ok) load();
  };

  return (
    <AdminShell title="Categories" subtitle="Organise the catalogue">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        {/* add form */}
        <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
          <h2 className="font-serif text-xl text-charcoal-800">Add Category</h2>
          <form onSubmit={add} className="mt-5 space-y-4">
            <div>
              <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Name</label>
              <input
                className="mt-2 w-full rounded-xl border border-sand-300 bg-white px-4 py-3 font-sans text-sm text-charcoal-800 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Leather Goods"
              />
            </div>
            <div>
              <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Description</label>
              <textarea
                className="mt-2 w-full resize-none rounded-xl border border-sand-300 bg-white px-4 py-3 font-sans text-sm text-charcoal-800 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="A short, elegant description"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 shadow-gold transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
              Add Category
            </button>
          </form>
        </section>

        {/* list */}
        <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
          <h2 className="font-serif text-xl text-charcoal-800">Categories</h2>
          {loading ? (
            <div className="py-10 text-center font-sans text-sm text-charcoal-500">Loading…</div>
          ) : (
            <div className="mt-5 space-y-3">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center gap-4 rounded-xl border border-sand-200/70 p-4 transition-colors hover:bg-sand-100/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-700">
                    <Tags size={16} />
                  </span>
                  <div className="flex-1">
                    <p className="font-serif text-lg text-charcoal-800">{category.name}</p>
                    <p className="font-sans text-xs text-charcoal-500">/{category.slug}</p>
                  </div>
                  <p className="hidden max-w-xs font-sans text-xs leading-relaxed text-charcoal-500 md:block">
                    {category.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => remove(category)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-sand-300 text-charcoal-400 transition-colors hover:border-red-400 hover:text-red-500"
                    aria-label="Delete category"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
