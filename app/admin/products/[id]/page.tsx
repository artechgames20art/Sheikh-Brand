'use client';

import { useEffect, useState } from 'react';
import { ProductForm } from '@/components/admin/ProductForm';
import type { Category, Product } from '@/lib/types';

export default function AdminEditProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`/api/products/${params.id}`).then((r) => r.json()),
      fetch('/api/categories').then((r) => r.json()),
    ])
      .then(([pRes, cRes]) => {
        setProduct(pRes.product as Product);
        setCategories(cRes.categories as Category[]);
        setReady(true);
      });
  }, [params.id]);

  if (!ready) {
    return <div className="py-20 text-center font-sans text-sm text-charcoal-500">Loading…</div>;
  }
  if (!product) {
    return <div className="py-20 text-center font-sans text-sm text-charcoal-500">Product not found.</div>;
  }
  return <ProductForm product={product} categories={categories} />;
}
