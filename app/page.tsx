import { Hero } from '@/components/hero/Hero';
import { ValueStrip } from '@/components/home/ValueStrip';
import { CategoryStrip } from '@/components/home/CategoryStrip';
import { FeaturedCollection } from '@/components/home/FeaturedCollection';
import { ShowcaseScroll } from '@/components/home/ShowcaseScroll';
import { StorySection } from '@/components/home/StorySection';
import { Testimonials } from '@/components/home/Testimonials';
import { FAQPreview } from '@/components/home/FAQPreview';
import { CTASection } from '@/components/home/CTASection';
import { CollectionGridSection } from '@/components/home/CollectionGridSection';
import { Marquee } from '@/components/ui/Marquee';
import { getCategories, getProducts } from '@/lib/data';

export default function HomePage() {
  const products = getProducts();
  const categories = getCategories();

  const featured = products.filter((p) => p.featured).slice(0, 6);
  const showcase = products.filter((p) => p.isBestSeller || p.isExclusive).slice(0, 5);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <>
      <Hero />
      <div className="border-y border-sand-200/70 bg-ivory-100 py-6">
        <Marquee
          items={['Fine Timepieces', 'Premium Accessories', 'Hand-Finished Craft', 'Since 1985', 'Worldwide Delivery', 'Lifetime Concierge Care']}
          icon={<span className="text-gold-500">✦</span>}
          speed={40}
        />
      </div>
      <ValueStrip />
      <CategoryStrip categories={categories} products={products} />
      <FeaturedCollection products={featured} />
      <ShowcaseScroll products={showcase} />
      <CollectionGridSection
        eyebrow="Most Loved"
        title="Best Sellers"
        subtitle="The pieces our clients return for — proven classics that have earned their place in the collection."
        products={bestSellers}
        href="/collections/best-sellers"
        linkLabel="View All"
      />
      <StorySection />
      <CollectionGridSection
        eyebrow="Just Arrived"
        title="New Arrivals"
        subtitle="The latest expressions of the house — fresh silhouettes and finishes for the season ahead."
        products={newArrivals}
        href="/collections/new-arrivals"
        linkLabel="View All"
      />
      <Testimonials />
      <FAQPreview />
      <CTASection />
    </>
  );
}
