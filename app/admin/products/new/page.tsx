'use client';

import { useEffect, useState } from 'react';
import { ProductForm } from '@/components/admin/ProductForm';
import type { Category } from '@/lib/types';

export default function AdminNewProductPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then((data) => {
        setCategories(data.categories as Category[]);
        setReady(true);
      });
  }, []);

  if (!ready) {
    return <div className="py-20 text-center font-sans text-sm text-charcoal-500">Loading…</div>;
  }
  return <ProductForm categories={categories} />;
}
