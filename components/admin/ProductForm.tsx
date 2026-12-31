'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Upload, Trash2, Plus, ArrowLeft, Loader2, ImageIcon } from 'lucide-react';
import type { Category, Product, ProductColor, ProductSpec } from '@/lib/types';
import { AdminShell } from '@/components/admin/AdminShell';
import { cn } from '@/lib/cn';

interface ProductFormProps {
  product?: Product;
  categories: Category[];
}

interface FormState {
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  price: string;
  compareAtPrice: string;
  images: string[];
  colors: ProductColor[];
  specs: ProductSpec[];
  featured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  isExclusive: boolean;
  has3D: boolean;
  stock: string;
  rating: string;
  reviewCount: string;
}

const EMPTY: FormState = {
  name: '',
  slug: '',
  category: '',
  shortDescription: '',
  description: '',
  price: '',
  compareAtPrice: '',
  images: [],
  colors: [],
  specs: [],
  featured: false,
  isNew: false,
  isBestSeller: false,
  isExclusive: false,
  has3D: false,
  stock: '10',
  rating: '0',
  reviewCount: '0',
};

export function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const editing = Boolean(product);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        slug: product.slug,
        category: product.category,
        shortDescription: product.shortDescription,
        description: product.description,
        price: String(product.price),
        compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : '',
        images: [...product.images],
        colors: product.colors.map((c) => ({ ...c })),
        specs: product.specs.map((s) => ({ ...s })),
        featured: product.featured,
        isNew: product.isNew,
        isBestSeller: product.isBestSeller,
        isExclusive: product.isExclusive,
        has3D: product.has3D,
        stock: String(product.stock),
        rating: String(product.rating),
        reviewCount: String(product.reviewCount),
      });
    } else if (categories[0]) {
      setForm((f) => ({ ...f, category: categories[0].slug }));
    }
  }, [product, categories]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onNameChange = (name: string) => {
    setForm((f) => ({
      ...f,
      name,
      slug: f.slug === slugify(product?.name ?? '') || !product ? slugify(name) : f.slug,
    }));
  };

  const uploadImages = async (files: FileList) => {
    setUploading(true);
    setError('');
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Upload failed');
      }
      const { url } = await res.json();
      urls.push(url);
    }
    setForm((f) => ({ ...f, images: [...f.images, ...urls] }));
    setUploading(false);
  };

  const save = async () => {
    setError('');
    if (!form.name || !form.category || !form.price) {
      setError('Name, category and price are required.');
      return;
    }
    setSaving(true);
    const payload: Partial<Product> = {
      name: form.name,
      slug: form.slug || slugify(form.name),
      category: form.category,
      shortDescription: form.shortDescription,
      description: form.description,
      price: Number(form.price),
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      images: form.images,
      colors: form.colors,
      specs: form.specs,
      featured: form.featured,
      isNew: form.isNew,
      isBestSeller: form.isBestSeller,
      isExclusive: form.isExclusive,
      has3D: form.has3D,
      stock: Number(form.stock) || 0,
      rating: Number(form.rating) || 0,
      reviewCount: Number(form.reviewCount) || 0,
    };
    try {
      const url = editing && product ? `/api/products/${product.id}` : '/api/products';
      const res = await fetch(url, {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Save failed');
      }
      router.push('/admin/products');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
      setSaving(false);
    }
  };

  const inputClass = 'w-full rounded-xl border border-sand-300 bg-white px-4 py-3 font-sans text-sm text-charcoal-800 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25';
  const labelClass = 'font-sans text-[11px] uppercase tracking-wider text-charcoal-500';

  return (
    <AdminShell
      title={editing ? `Edit · ${product?.name}` : 'Add New Product'}
      subtitle={editing ? 'Update product details, pricing and images' : 'Create a new piece for the collection'}
    >
      <div className="mb-8">
        <Link href="/admin/products" className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal-500 hover:text-gold-700">
          <ArrowLeft size={14} />
          Back to Products
        </Link>
      </div>

      {error && (
        <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 font-sans text-sm text-red-600">{error}</p>
      )}

      <div className="space-y-10">
        {/* basics */}
        <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
          <h2 className="font-serif text-xl text-charcoal-800">Basic Details</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className={labelClass}>Product Name</label>
              <input className={`mt-2 ${inputClass}`} value={form.name} onChange={(e) => onNameChange(e.target.value)} placeholder="e.g. SHEIKH Heritage Gold" />
            </div>
            <div>
              <label className={labelClass}>Slug</label>
              <input className={`mt-2 ${inputClass}`} value={form.slug} onChange={(e) => set('slug', e.target.value)} placeholder="auto-generated" />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select className={`mt-2 ${inputClass}`} value={form.category} onChange={(e) => set('category', e.target.value)}>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Short Description</label>
              <input className={`mt-2 ${inputClass}`} value={form.shortDescription} onChange={(e) => set('shortDescription', e.target.value)} placeholder="One elegant line shown on cards" />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Full Description</label>
              <textarea className={`mt-2 ${inputClass} min-h-[120px] resize-y`} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="The story of the piece" />
            </div>
          </div>
        </section>

        {/* pricing & flags */}
        <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
          <h2 className="font-serif text-xl text-charcoal-800">Pricing & Availability</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <div>
              <label className={labelClass}>Price (PKR)</label>
              <input type="number" className={`mt-2 ${inputClass}`} value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="42900" />
            </div>
            <div>
              <label className={labelClass}>Compare-at Price (optional)</label>
              <input type="number" className={`mt-2 ${inputClass}`} value={form.compareAtPrice} onChange={(e) => set('compareAtPrice', e.target.value)} placeholder="49900" />
            </div>
            <div>
              <label className={labelClass}>Stock</label>
              <input type="number" className={`mt-2 ${inputClass}`} value={form.stock} onChange={(e) => set('stock', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Rating</label>
              <input type="number" step="0.1" className={`mt-2 ${inputClass}`} value={form.rating} onChange={(e) => set('rating', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Review Count</label>
              <input type="number" className={`mt-2 ${inputClass}`} value={form.reviewCount} onChange={(e) => set('reviewCount', e.target.value)} />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { key: 'featured', label: 'Featured' },
              { key: 'isNew', label: 'New Arrival' },
              { key: 'isBestSeller', label: 'Best Seller' },
              { key: 'isExclusive', label: 'Exclusive' },
              { key: 'has3D', label: '3D Viewer' },
            ].map((flag) => (
              <button
                key={flag.key}
                type="button"
                onClick={() => set(flag.key as 'featured', !form[flag.key as 'featured'])}
                className={cn(
                  'rounded-full border px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-widest transition-all',
                  form[flag.key as 'featured']
                    ? 'border-gold-500 bg-gold-500 text-ivory-50 shadow-gold'
                    : 'border-sand-300 text-charcoal-500 hover:border-gold-500'
                )}
              >
                {form[flag.key as 'featured'] ? '✓ ' : ''}{flag.label}
              </button>
            ))}
          </div>
        </section>

        {/* images */}
        <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
          <h2 className="font-serif text-xl text-charcoal-800">Product Images</h2>
          <p className="mt-2 font-sans text-xs text-charcoal-500">Upload multiple images — they appear in the gallery, cards and detail page.</p>

          <div className="mt-5 flex flex-wrap gap-4">
            {form.images.map((img, i) => (
              <div key={`${img}-${i}`} className="relative h-28 w-24 overflow-hidden rounded-xl border border-sand-200 bg-sand-100">
                <img src={img} alt={`Product image ${i + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => set('images', form.images.filter((_, idx) => idx !== i))}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-charcoal-900/70 text-ivory-50 backdrop-blur transition-colors hover:bg-red-600"
                  aria-label="Remove image"
                >
                  <Trash2 size={12} />
                </button>
                <span className="absolute bottom-1 left-1 rounded-full bg-charcoal-900/60 px-1.5 py-0.5 font-sans text-[9px] text-ivory-50">
                  {i === 0 ? 'Main' : `View ${i + 1}`}
                </span>
              </div>
            ))}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="flex h-28 w-24 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-sand-300 text-charcoal-400 transition-colors hover:border-gold-500 hover:text-gold-700"
            >
              {uploading ? <Loader2 size={20} className="animate-spin" /> : <Upload size={20} />}
              <span className="font-sans text-[10px] uppercase tracking-wider">Upload</span>
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => e.target.files && uploadImages(e.target.files)}
          />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <input
              className={`${inputClass} max-w-sm`}
              value={form.images.length > 0 ? '' : ''}
              placeholder="or paste an image URL"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const value = (e.target as HTMLInputElement).value.trim();
                  if (value) {
                    set('images', [...form.images, value]);
                    (e.target as HTMLInputElement).value = '';
                  }
                }
              }}
            />
            <ImageIcon size={14} className="text-charcoal-400" />
          </div>
        </section>

        {/* colours */}
        <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl text-charcoal-800">Available Colours</h2>
            <button
              type="button"
              onClick={() => set('colors', [...form.colors, { name: '', hex: '#cda043' }])}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/60 px-4 py-2 font-sans text-[11px] uppercase tracking-widest text-gold-700 hover:bg-gold-500 hover:text-ivory-50"
            >
              <Plus size={12} /> Add
            </button>
          </div>
          <div className="mt-5 space-y-3">
            {form.colors.map((color, i) => (
              <div key={i} className="flex items-center gap-4">
                <input
                  type="color"
                  value={color.hex}
                  onChange={(e) => set('colors', form.colors.map((c, idx) => (idx === i ? { ...c, hex: e.target.value } : c)))}
                  className="h-11 w-14 cursor-pointer rounded-xl border border-sand-300 bg-white"
                />
                <input
                  className={inputClass}
                  value={color.name}
                  onChange={(e) => set('colors', form.colors.map((c, idx) => (idx === i ? { ...c, name: e.target.value } : c)))}
                  placeholder="Colour name"
                />
                <button
                  type="button"
                  onClick={() => set('colors', form.colors.filter((_, idx) => idx !== i))}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-sand-300 text-charcoal-400 transition-colors hover:border-red-400 hover:text-red-500"
                  aria-label="Remove colour"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            {form.colors.length === 0 && (
              <p className="font-sans text-sm text-charcoal-500">No colours added yet.</p>
            )}
          </div>
        </section>

        {/* specs */}
        <section className="rounded-2xl border border-sand-200/70 bg-white p-7 shadow-soft">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl text-charcoal-800">Specifications</h2>
            <button
              type="button"
              onClick={() => set('specs', [...form.specs, { label: '', value: '' }])}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/60 px-4 py-2 font-sans text-[11px] uppercase tracking-widest text-gold-700 hover:bg-gold-500 hover:text-ivory-50"
            >
              <Plus size={12} /> Add
            </button>
          </div>
          <div className="mt-5 space-y-3">
            {form.specs.map((spec, i) => (
              <div key={i} className="flex items-center gap-4">
                <input
                  className={inputClass}
                  value={spec.label}
                  onChange={(e) => set('specs', form.specs.map((s, idx) => (idx === i ? { ...s, label: e.target.value } : s)))}
                  placeholder="Label (e.g. Movement)"
                />
                <input
                  className={inputClass}
                  value={spec.value}
                  onChange={(e) => set('specs', form.specs.map((s, idx) => (idx === i ? { ...s, value: e.target.value } : s)))}
                  placeholder="Value (e.g. Automatic)"
                />
                <button
                  type="button"
                  onClick={() => set('specs', form.specs.filter((_, idx) => idx !== i))}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-sand-300 text-charcoal-400 transition-colors hover:border-red-400 hover:text-red-500"
                  aria-label="Remove spec"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            {form.specs.length === 0 && (
              <p className="font-sans text-sm text-charcoal-500">No specifications added yet.</p>
            )}
          </div>
        </section>

        {/* save */}
        <div className="flex flex-col items-center justify-end gap-4 sm:flex-row">
          <Link
            href="/admin/products"
            className="rounded-full border border-sand-300 px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-charcoal-600 transition-colors hover:border-gold-500 hover:text-gold-700"
          >
            Cancel
          </Link>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 px-12 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 shadow-gold transition-transform hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : null}
            {editing ? 'Save Changes' : 'Create Product'}
          </button>
        </div>
      </div>
    </AdminShell>
  );
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
