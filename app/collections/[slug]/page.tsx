import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProducts } from '@/lib/data';
import { ShopBrowser } from '@/components/shop/ShopBrowser';
import { PageHeader } from '@/components/shop/PageHeader';

export const dynamic = 'force-dynamic';

const COLLECTIONS: Record<string, { eyebrow: string; title: string; subtitle: string }> = {
  featured: {
    eyebrow: 'Curated Edit',
    title: 'Featured Collection',
    subtitle: 'The flagship pieces our concierge recommends first — the definitive SHEIKH BRAND experience.',
  },
  'best-sellers': {
    eyebrow: 'Most Coveted',
    title: 'Best Sellers',
    subtitle: 'Proven classics that have earned their place — the timepieces and accessories our clients return for.',
  },
  'new-arrivals': {
    eyebrow: 'The New Season',
    title: 'New Arrivals',
    subtitle: 'Fresh expressions of the house — new silhouettes, finishes and colourways for the season ahead.',
  },
  exclusive: {
    eyebrow: 'Limited Edition',
    title: 'Exclusive Collection',
    subtitle: 'Numbered and rare — pieces reserved for those who seek the extraordinary.',
  },
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const meta = COLLECTIONS[params.slug];
  return {
    title: meta ? meta.title : 'Collection',
    description: meta ? meta.subtitle : 'SHEIKH BRAND collection',
  };
}

export default function CollectionPage({ params }: { params: { slug: string } }) {
  const meta = COLLECTIONS[params.slug];
  if (!meta) notFound();

  let products = getProducts();
  if (params.slug === 'featured') products = products.filter((p) => p.featured);
  else if (params.slug === 'best-sellers') products = products.filter((p) => p.isBestSeller);
  else if (params.slug === 'new-arrivals') products = products.filter((p) => p.isNew);
  else if (params.slug === 'exclusive') products = products.filter((p) => p.isExclusive);

  return (
    <>
      <PageHeader eyebrow={meta.eyebrow} title={meta.title} subtitle={meta.subtitle} />
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-8 md:py-20">
        <ShopBrowser products={products} collection={params.slug} />
      </div>
    </>
  );
}
