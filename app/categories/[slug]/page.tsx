import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategories, getProducts } from '@/lib/data';
import { ShopBrowser } from '@/components/shop/ShopBrowser';
import { PageHeader } from '@/components/shop/PageHeader';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const category = getCategories().find((c) => c.slug === params.slug);
  return {
    title: category ? category.name : 'Category',
    description: category ? category.description : 'SHEIKH BRAND category',
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategories().find((c) => c.slug === params.slug);
  if (!category) notFound();
  const products = getProducts().filter((p) => p.category === category.slug);

  return (
    <>
      <PageHeader
        eyebrow="Category"
        title={category.name}
        subtitle={category.description}
      />
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-8 md:py-20">
        <ShopBrowser products={products} />
      </div>
    </>
  );
}
