import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, adminToken } from '@/lib/admin-auth';

export async function POST(req: Request) {
  const fd = await req.formData();
  const token = adminToken();
  const ok = token && String(fd.get('password') || '') === process.env.ADMIN_PASSWORD;
  const res = NextResponse.redirect(new URL(ok ? '/admin' : '/admin?error=1', req.url), 303);
  if (ok) res.cookies.set(ADMIN_COOKIE, token!, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 60 });
  return res;
}

export async function GET(req: Request) {
  // Logout
  const res = NextResponse.redirect(new URL('/admin', req.url), 303);
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
