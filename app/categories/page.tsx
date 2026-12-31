import type { Metadata } from 'next';
import Link from 'next/link';
import { getCategories, getProducts } from '@/lib/data';
import { PageHeader } from '@/components/shop/PageHeader';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse SHEIKH BRAND by category — timepieces and premium accessories.',
};

export default function CategoriesPage() {
  const categories = getCategories();
  const products = getProducts();

  return (
    <>
      <PageHeader
        eyebrow="Browse"
        title="Shop by Category"
        subtitle="Two houses of craft, one standard of excellence."
      />
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-8 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((cat, i) => {
            const items = products.filter((p) => p.category === cat.slug);
            return (
              <Reveal key={cat.id} delay={i * 0.1}>
                <Link
                  href={`/categories/${cat.slug}`}
                  className="group relative flex h-[320px] flex-col justify-end overflow-hidden rounded-3xl border border-sand-200/70 bg-white p-10 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft-lg"
                >
                  <div
                    className="absolute inset-0 opacity-90"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 75% 25%, rgba(205,160,67,0.22), transparent 60%), linear-gradient(160deg, #fdfcf9, #f4ede1)',
                    }}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-5xl text-gold-600/50">0{i + 1}</span>
                      <ArrowUpRight
                        size={22}
                        className="text-charcoal-400 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-700"
                      />
                    </div>
                    <h2 className="mt-8 font-serif text-4xl text-charcoal-800">{cat.name}</h2>
                    <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-charcoal-500">
                      {cat.description}
                    </p>
                    <p className="mt-6 font-sans text-[11px] uppercase tracking-widest text-gold-700">
                      {items.length} {items.length === 1 ? 'piece' : 'pieces'}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </>
  );
}
