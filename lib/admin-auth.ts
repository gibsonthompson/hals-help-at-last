// Simple password gate for /admin. Env var: ADMIN_PASSWORD
import { createHash } from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE = 'hal_admin';
export const adminToken = () => {
  const pw = process.env.ADMIN_PASSWORD;
  return pw ? createHash('sha256').update(`hal-admin:${pw}`).digest('hex') : null;
};

export async function isAdmin() {
  const t = adminToken();
  if (!t) return false;
  const c = (await cookies()).get(ADMIN_COOKIE)?.value;
  return c === t;
}
