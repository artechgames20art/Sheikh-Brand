import type { MetadataRoute } from 'next';
import { getCategories, getProducts } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://sheikhbrand.com';
  const staticPaths = ['', '/shop', '/categories', '/about', '/contact', '/faq', '/checkout', '/wishlist'];

  const categoryPaths = getCategories().map((c) => ({
    url: `${base}/categories/${c.slug}`,
    lastModified: new Date(),
  }));

  const collectionPaths = ['featured', 'best-sellers', 'new-arrivals', 'exclusive'].map((c) => ({
    url: `${base}/collections/${c}`,
    lastModified: new Date(),
  }));

  const productPaths = getProducts().map((p) => ({
    url: `${base}/shop/${p.slug}`,
    lastModified: new Date(p.updatedAt),
  }));

  return [
    ...staticPaths.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...categoryPaths,
    ...collectionPaths,
    ...productPaths,
  ];
}
