'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Eye } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { useTilt } from '@/lib/hooks/useTilt';
import { cn } from '@/lib/cn';
import { SmartImage } from '@/components/ui/SmartImage';

interface ProductCardProps {
  product: Product;
  index?: number;
  priority?: boolean;
}

export function ProductCard({ product, index = 0, priority = false }: ProductCardProps) {
  const add = useCart((s) => s.add);
  const toggleWish = useWishlist((s) => s.toggle);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const [added, setAdded] = useState(false);
  const { ref, style, onMouseMove, onMouseLeave } = useTilt(6);

  const handleAdd = () => {
    add(product, product.colors[0]?.name);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.09, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={style}
        className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-sand-200/70 bg-white shadow-card will-change-transform"
      >
        <Link
          href={`/shop/${product.slug}`}
          className={cn(
            'absolute inset-0 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]',
            added ? '' : ''
          )}
          aria-label={`View ${product.name}`}
        >
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 30vw"
            priority={priority}
          />
        </Link>

        {/* hover veil */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-900/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* badges */}
        <div className="absolute left-4 top-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-gold-500 text-[10px] font-sans font-medium uppercase tracking-widest px-3 py-1 rounded-full text-ivory-50">
              New
            </span>
          )}
          {product.isExclusive && (
            <span className="bg-charcoal-800/90 backdrop-blur text-[10px] font-sans font-medium uppercase tracking-widest px-3 py-1 rounded-full text-gold-200">
              Exclusive
            </span>
          )}
          {product.compareAtPrice && (
            <span className="bg-white/90 text-[10px] font-sans font-medium uppercase tracking-widest px-3 py-1 rounded-full text-gold-700">
              Sale
            </span>
          )}
        </div>

        {/* wishlist */}
        <button
          type="button"
          onClick={() => toggleWish(product)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition-all duration-300',
            wished
              ? 'border-gold-500 bg-gold-500 text-white shadow-gold'
              : 'border-charcoal-200/60 bg-white/80 text-charcoal-600 hover:border-gold-500 hover:text-gold-600'
          )}
        >
          <Heart size={16} fill={wished ? 'currentColor' : 'none'} />
        </button>

        {/* quick actions */}
        <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2 opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          <Link
            href={`/shop/${product.slug}`}
            className="flex items-center justify-center gap-2 rounded-full border border-ivory-50/70 bg-white/95 py-2.5 text-[11px] font-sans font-medium uppercase tracking-widest text-charcoal-800 backdrop-blur transition-colors hover:bg-ivory-50"
          >
            <Eye size={13} />
            View Details
          </Link>
          <button
            type="button"
            onClick={handleAdd}
            className={cn(
              'rounded-full py-2.5 text-[11px] font-sans font-medium uppercase tracking-widest text-ivory-50 shadow-gold transition-all',
              added
                ? 'bg-charcoal-700'
                : 'bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 hover:-translate-y-0.5'
            )}
          >
            {added ? 'Added to Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* meta */}
      <div className="mt-5 px-1">
        <div className="flex items-baseline justify-between gap-3">
          <Link
            href={`/shop/${product.slug}`}
            className="font-serif text-lg leading-tight text-charcoal-800 transition-colors hover:text-gold-700"
          >
            {product.name}
          </Link>
          <span className="font-sans text-sm font-medium text-gold-700 whitespace-nowrap">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-relaxed text-charcoal-500">
          {product.shortDescription}
        </p>
        <div className="mt-3 flex items-center gap-1.5">
          {product.colors.slice(0, 4).map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="h-3.5 w-3.5 rounded-full border border-sand-300/80 shadow-inner"
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
