import type { Metadata } from 'next';
import { getProducts } from '@/lib/data';
import { ShopBrowser } from '@/components/shop/ShopBrowser';
import { PageHeader } from '@/components/shop/PageHeader';

export const metadata: Metadata = {
  title: 'Shop All',
  description:
    'Explore the complete SHEIKH BRAND collection — luxury timepieces and premium accessories, crafted to be inherited.',
};

export default function ShopPage() {
  const products = getProducts();
  return (
    <>
      <PageHeader
        eyebrow="The Collection"
        title="Shop All"
        subtitle="Every timepiece and accessory from the house of SHEIKH BRAND — curated for those who measure luxury in detail."
      />
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-8 md:py-20">
        <ShopBrowser products={products} />
      </div>
    </>
  );
}
