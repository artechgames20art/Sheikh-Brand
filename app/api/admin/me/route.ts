import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const authorized = verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value);
  return NextResponse.json({ authorized });
}
