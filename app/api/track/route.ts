// POST /api/track: stores one site event (page view, call click, text click, estimate click, form events)
import { NextResponse } from 'next/server';
import { dbInsert } from '@/lib/supabase';

const ALLOWED = new Set(['page_view', 'call_click', 'text_click', 'estimate_click', 'form_start', 'lead_submit', 'popup_shown', 'popup_claim', 'popup_close']);
const s = (v: unknown, max = 200) => (v === undefined || v === null ? null : String(v).slice(0, max));

function parseUA(ua: string) {
  const device = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'mobile' : 'desktop';
  const browser = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : /Firefox\//.test(ua) ? 'Firefox' : 'Other';
  const os = /iPhone|iPad|iOS/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac OS/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : 'Other';
  return { device, browser, os };
}

const BOT = /bot|crawl|spider|slurp|preview|headless|GPTBot|ClaudeBot|PerplexityBot|OAI-SearchBot/i;

export async function POST(req: Request) {
  const ua = req.headers.get('user-agent') || '';
  if (BOT.test(ua)) return new NextResponse(null, { status: 204 });
  const b = await req.json().catch(() => null);
  if (!b || !ALLOWED.has(b.event)) return new NextResponse(null, { status: 204 });

  const h = req.headers;
  await dbInsert('hal_site_events', {
    event: b.event,
    visitor_id: s(b.visitor_id, 60),
    session_id: s(b.session_id, 60),
    path: s(b.path, 200),
    label: s(b.label, 100),
    zone: s(b.zone, 80),
    target: s(b.target, 200),
    props: b.props && typeof b.props === 'object' ? b.props : null,
    source: s(b.source, 60),
    medium: s(b.medium, 40),
    campaign: s(b.campaign, 100),
    referrer: s(b.referrer, 300),
    landing_page: s(b.landing_page, 200),
    ...parseUA(ua),
    city: h.get('x-vercel-ip-city') ? decodeURIComponent(h.get('x-vercel-ip-city')!) : null,
    region: h.get('x-vercel-ip-country-region'),
    country: h.get('x-vercel-ip-country'),
  });
  return new NextResponse(null, { status: 204 });
}
