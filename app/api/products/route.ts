import { NextRequest, NextResponse } from 'next/server';
import { getProducts, slugify, upsertProduct } from '@/lib/data';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth';
import type { Product, ProductColor, ProductSpec } from '@/lib/types';

export const dynamic = 'force-dynamic';

function isAdmin(request: NextRequest): boolean {
  return verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value);
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const collection = searchParams.get('collection');
  const q = searchParams.get('q')?.toLowerCase().trim();
  const limit = searchParams.get('limit');

  let products = getProducts();

  if (category) {
    products = products.filter((p) => p.category === category);
  }
  if (collection === 'featured') {
    products = products.filter((p) => p.featured);
  } else if (collection === 'best-sellers') {
    products = products.filter((p) => p.isBestSeller);
  } else if (collection === 'new-arrivals') {
    products = products.filter((p) => p.isNew);
  } else if (collection === 'exclusive') {
    products = products.filter((p) => p.isExclusive);
  }
  if (q) {
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }
  if (limit) {
    products = products.slice(0, parseInt(limit, 10));
  }

  return NextResponse.json({ products });
}

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<Product>;
    if (!body.name || !body.category || typeof body.price !== 'number') {
      return NextResponse.json({ error: 'Name, category and price are required' }, { status: 400 });
    }
    const id = `p-${slugify(body.name)}-${Math.random().toString(36).slice(2, 7)}`;
    const now = new Date().toISOString();
    const product: Product = {
      id,
      name: body.name,
      slug: slugify(body.name),
      category: body.category,
      shortDescription: body.shortDescription ?? '',
      description: body.description ?? body.shortDescription ?? '',
      price: body.price,
      compareAtPrice: body.compareAtPrice,
      images: Array.isArray(body.images) ? body.images : [],
      colors: Array.isArray(body.colors) ? (body.colors as ProductColor[]) : [],
      specs: Array.isArray(body.specs) ? (body.specs as ProductSpec[]) : [],
      featured: Boolean(body.featured),
      isNew: Boolean(body.isNew),
      isBestSeller: Boolean(body.isBestSeller),
      isExclusive: Boolean(body.isExclusive),
      rating: body.rating ?? 0,
      reviewCount: body.reviewCount ?? 0,
      stock: body.stock ?? 0,
      has3D: Boolean(body.has3D),
      createdAt: now,
      updatedAt: now,
    };
    return NextResponse.json({ product: upsertProduct(product) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid product data' }, { status: 400 });
  }
}
