import { NextRequest, NextResponse } from 'next/server';
import { deleteProduct, getProductById, upsertProduct } from '@/lib/data';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth';
import type { Product, ProductColor, ProductSpec } from '@/lib/types';
import { slugify } from '@/lib/data';

export const dynamic = 'force-dynamic';

function isAdmin(request: NextRequest): boolean {
  return verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value);
}

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<Product>;
    const existing = getProductById(params.id);
    if (!existing) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const updated: Product = {
      ...existing,
      name: body.name ?? existing.name,
      slug: body.slug ? slugify(body.slug) : slugify(body.name ?? existing.name),
      category: body.category ?? existing.category,
      shortDescription: body.shortDescription ?? existing.shortDescription,
      description: body.description ?? existing.description,
      price: typeof body.price === 'number' ? body.price : existing.price,
      compareAtPrice:
        typeof body.compareAtPrice === 'number' ? body.compareAtPrice : existing.compareAtPrice,
      images: Array.isArray(body.images) ? body.images : existing.images,
      colors: Array.isArray(body.colors)
        ? body.colors.map((c: ProductColor) => c)
        : existing.colors,
      specs: Array.isArray(body.specs) ? (body.specs.map((s: ProductSpec) => s) as ProductSpec[]) : existing.specs,
      featured: typeof body.featured === 'boolean' ? body.featured : existing.featured,
      isNew: typeof body.isNew === 'boolean' ? body.isNew : existing.isNew,
      isBestSeller: typeof body.isBestSeller === 'boolean' ? body.isBestSeller : existing.isBestSeller,
      isExclusive: typeof body.isExclusive === 'boolean' ? body.isExclusive : existing.isExclusive,
      rating: typeof body.rating === 'number' ? body.rating : existing.rating,
      reviewCount: typeof body.reviewCount === 'number' ? body.reviewCount : existing.reviewCount,
      stock: typeof body.stock === 'number' ? body.stock : existing.stock,
      has3D: typeof body.has3D === 'boolean' ? body.has3D : existing.has3D,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ product: upsertProduct(updated) });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid product data' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const ok = deleteProduct(params.id);
  if (!ok) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
