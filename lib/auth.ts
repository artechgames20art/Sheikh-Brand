import { createHmac, timingSafeEqual } from 'crypto';

const SECRET =
  process.env.SESSION_SECRET ||
  'sheikh-brand-dev-secret-change-in-production-9f2c7a';
const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export interface SessionPayload {
  role: 'admin';
  exp: number;
}

function sign(payload: SessionPayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = createHmac('sha256', SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function createAdminToken(): string {
  return sign({ role: 'admin', exp: Date.now() + TOKEN_TTL_MS });
}

export function verifyAdminToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const [body, sig] = token.split('.');
  if (!body || !sig) return false;
  const expected = createHmac('sha256', SECRET).update(body).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  if (!timingSafeEqual(a, b)) return false;
  try {
    const payload = JSON.parse(
      Buffer.from(body, 'base64url').toString('utf8')
    ) as SessionPayload;
    return payload.role === 'admin' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

export const ADMIN_COOKIE = 'sb_admin_token';

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'sheikh2026';
}
