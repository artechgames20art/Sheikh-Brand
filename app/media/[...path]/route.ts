import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { MEDIA_DIR } from '@/lib/data';

export const dynamic = 'force-dynamic';

const TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};

export async function GET(_request: NextRequest, { params }: { params: { path: string[] } }) {
  const relative = params.path.join('/');
  // prevent path traversal
  if (relative.includes('..') || relative.startsWith('/') || path.isAbsolute(relative)) {
    return new NextResponse('Not found', { status: 404 });
  }
  const filePath = path.join(MEDIA_DIR, relative);
  if (!filePath.startsWith(MEDIA_DIR) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return new NextResponse('Not found', { status: 404 });
  }
  const ext = path.extname(filePath).toLowerCase();
  const data = fs.readFileSync(filePath);
  return new NextResponse(new Uint8Array(data), {
    status: 200,
    headers: {
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
