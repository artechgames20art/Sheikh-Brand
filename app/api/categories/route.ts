import { NextRequest, NextResponse } from 'next/server';
import { getCategories, slugify, upsertCategory } from '@/lib/data';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth';
import type { Category } from '@/lib/types';

export const dynamic = 'force-dynamic';

function isAdmin(request: NextRequest): boolean {
  return verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value);
}

export async function GET() {
  return NextResponse.json({ categories: getCategories() });
}

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<Category>;
    if (!body.name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    const category: Category = {
      id: body.id ?? `cat-${slugify(body.name)}-${Math.random().toString(36).slice(2, 6)}`,
      name: body.name,
      slug: body.slug ? slugify(body.slug) : slugify(body.name),
      description: body.description ?? '',
    };
    return NextResponse.json({ category: upsertCategory(category) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid category data' }, { status: 400 });
  }
}
