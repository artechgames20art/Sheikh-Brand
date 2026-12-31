'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Zap,
  Star,
  Check,
  ShieldCheck,
  Truck,
  RotateCw,
} from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { Watch3D } from '@/components/hero/Watch3D';
import { SmartImage } from '@/components/ui/SmartImage';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { GoldDivider } from '@/components/ui/GoldDivider';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductGrid } from '@/components/product/ProductGrid';

interface ProductDetailProps {
  product: Product;
  related: Product[];
}

export function ProductDetail({ product, related }: ProductDetailProps) {
  const router = useRouter();
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]?.name ?? '');
  const [quantity, setQuantity] = useState(1);
  const [view3D, setView3D] = useState(false);
  const [added, setAdded] = useState(false);

  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);
  const toggleWish = useWishlist((s) => s.toggle);
  const wished = useWishlist((s) => s.ids.includes(product.id));

  const handleAdd = (buyNow = false) => {
    add(product, color, quantity);
    if (buyNow) {
      router.push('/checkout');
      return;
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const dialHex = product.colors.find((c) => c.name === color)?.hex || '#1c1b17';

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-8 md:py-16">
      {/* breadcrumb */}
      <nav className="mb-10 flex items-center gap-2 font-sans text-[11px] uppercase tracking-wider text-charcoal-500">
        <Link href="/" className="hover:text-gold-700">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-gold-700">Shop</Link>
        <span>/</span>
        <span className="text-gold-700">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        {/* gallery */}
        <div className="flex flex-col gap-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-sand-200/70 bg-white shadow-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={view3D ? '3d' : activeImage}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                {view3D ? (
                  <div className="h-full w-full bg-gradient-to-br from-ivory-100 to-sand-100">
                    <Watch3D
                      dialColor={dialHex === '#1c1b17' || dialHex === '#e8e9ea' ? '#1c1b17' : dialHex}
                      goldColor="#cda043"
                      strapColor="#513f24"
                      autoRotate
                    />
                  </div>
                ) : (
                  <SmartImage
                    src={product.images[activeImage]}
                    alt={`${product.name} — view ${activeImage + 1}`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {product.has3D && (
              <button
                type="button"
                onClick={() => setView3D((v) => !v)}
                className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-ivory-50/50 bg-charcoal-800/80 px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-widest text-gold-200 backdrop-blur transition-colors hover:bg-gold-600 hover:text-ivory-50"
              >
                <Zap size={12} />
                {view3D ? 'View Gallery' : 'View in 3D'}
              </button>
            )}
          </div>

          {/* thumbnails */}
          {!view3D && (
            <div className="flex gap-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    'relative h-24 w-20 overflow-hidden rounded-xl border-2 transition-all',
                    activeImage === i ? 'border-gold-500' : 'border-transparent opacity-70 hover:opacity-100'
                  )}
                >
                  <SmartImage src={img} alt={`${product.name} thumbnail ${i + 1}`} sizes="80px" />
                </button>
              ))}
              {product.has3D && (
                <button
                  type="button"
                  onClick={() => setView3D(true)}
                  className="flex h-24 w-20 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-gold-500/50 text-gold-700 transition-colors hover:bg-gold-50"
                >
                  <Zap size={16} />
                  <span className="text-[8px] uppercase tracking-wider">3D</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* purchase panel */}
        <div className="lg:pt-4">
          <Reveal>
            {product.isExclusive && (
              <span className="inline-block rounded-full bg-charcoal-800 px-4 py-1.5 font-sans text-[10px] font-medium uppercase tracking-widest text-gold-200">
                Exclusive Collection
              </span>
            )}
            <h1 className="mt-5 font-serif text-4xl leading-tight text-charcoal-900 md:text-5xl">{product.name}</h1>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={i < Math.round(product.rating) ? 'fill-gold-500 text-gold-500' : 'text-sand-300'}
                  />
                ))}
                <span className="ml-1.5 font-sans text-xs text-charcoal-500">
                  {product.rating} · {product.reviewCount} reviews
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-baseline gap-4">
              <span className="font-serif text-4xl text-gold-700 md:text-5xl">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className="font-sans text-lg text-charcoal-400 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-6 font-serif text-xl italic leading-relaxed text-charcoal-600">
              {product.shortDescription}
            </p>

            <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal-500">{product.description}</p>

            <GoldDivider className="my-8" width={90} />

            {/* colours */}
            <div>
              <p className="font-sans text-[11px] font-medium uppercase tracking-widest text-charcoal-500">
                Available Colour — {color}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    title={c.name}
                    className={cn(
                      'relative h-11 w-11 rounded-full border-2 transition-all',
                      color === c.name ? 'border-gold-500 ring-2 ring-gold-500/30' : 'border-sand-300 hover:border-gold-400'
                    )}
                    style={{ backgroundColor: c.hex }}
                  >
                    {color === c.name && (
                      <Check size={16} className="absolute inset-0 m-auto text-white drop-shadow" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* quantity + actions */}
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-1 rounded-full border border-sand-300 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-12 w-12 items-center justify-center text-charcoal-600 hover:text-gold-700"
                >
                  <Minus size={15} />
                </button>
                <span className="w-10 text-center font-sans text-base text-charcoal-800">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-12 w-12 items-center justify-center text-charcoal-600 hover:text-gold-700"
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(false)}
                className={cn(
                  'flex flex-1 items-center justify-center gap-2.5 rounded-full px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide2 transition-all',
                  added
                    ? 'bg-charcoal-700 text-ivory-50'
                    : 'bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 text-ivory-50 shadow-gold hover:-translate-y-0.5'
                )}
              >
                <ShoppingBag size={15} />
                {added ? 'Added to Cart' : `Add to Cart · ${formatPrice(product.price * quantity)}`}
              </button>

              <button
                type="button"
                onClick={() => handleAdd(true)}
                className="flex items-center justify-center gap-2.5 rounded-full border border-charcoal-800 bg-charcoal-800 px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 transition-all hover:bg-charcoal-900"
              >
                <Zap size={14} />
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => toggleWish(product)}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                className={cn(
                  'flex h-[52px] w-[52px] items-center justify-center rounded-full border transition-all',
                  wished
                    ? 'border-gold-500 bg-gold-500 text-white'
                    : 'border-sand-300 text-charcoal-600 hover:border-gold-500 hover:text-gold-700'
                )}
              >
                <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* trust */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-sand-200/70 pt-8">
              {[
                { icon: ShieldCheck, label: '2-Year Warranty' },
                { icon: Truck, label: 'Free Worldwide Shipping' },
                { icon: RotateCw, label: '30-Day Returns' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                  <item.icon size={20} className="text-gold-600" />
                  <span className="font-sans text-[10px] uppercase tracking-wider text-charcoal-500">{item.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* specifications */}
      <section className="mt-24">
        <GoldDivider className="mb-12" />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">Specifications</p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal-800">Technical Detail</h2>
            <dl className="mt-8 divide-y divide-sand-200/70 border-y border-sand-200/70">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between gap-6 py-4">
                  <dt className="font-sans text-xs uppercase tracking-wider text-charcoal-500">{spec.label}</dt>
                  <dd className="font-sans text-sm text-charcoal-800">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">The SHEIKH Promise</p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal-800">Why This Piece</h2>
            <div className="mt-6 space-y-4 font-sans text-sm leading-relaxed text-charcoal-600">
              <p>
                Every SHEIKH BRAND piece is assembled and validated by hand, then presented in our
                signature luxury packaging with a certified authenticity card.
              </p>
              <p>
                A two-year international warranty covers manufacturing defects, and our concierge
                team remains at your service for servicing, resizing and care for the life of the piece.
              </p>
              <p>
                Complimentary worldwide shipping is included — fully tracked, insured and
                delivered with the care your purchase deserves.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-24">
          <Reveal className="mb-14">
            <p className="font-sans text-[11px] uppercase tracking-ultra text-gold-600">Complete the Look</p>
            <h2 className="mt-3 font-serif text-4xl text-charcoal-800 md:text-5xl">You May Also Like</h2>
          </Reveal>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
