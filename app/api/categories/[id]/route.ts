import { NextRequest, NextResponse } from 'next/server';
import { deleteCategory } from '@/lib/data';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  if (!verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const ok = deleteCategory(params.id);
  if (!ok) {
    return NextResponse.json({ error: 'Category not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
