import { NextRequest, NextResponse } from 'next/server';
import { getOrderById, updateOrder } from '@/lib/data';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth';
import type { OrderStatus } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  const order = getOrderById(params.id);
  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }
  return NextResponse.json({ order });
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  if (!verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as { status?: OrderStatus; whatsappSent?: boolean };
  const order = updateOrder(params.id, body);
  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }
  return NextResponse.json({ order });
}
