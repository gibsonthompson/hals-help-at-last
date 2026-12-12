// ============================================================================
// POST /api/lead
// Free estimate requests: saved to Supabase (hal_leads) and sent as SMS alerts via Telnyx.
//
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY   lead storage (see lib/supabase.ts)
//   TELNYX_API_KEY                            Telnyx API v2 key
//   TELNYX_PHONE_NUMBER                       Sending number in E.164
//   TELNYX_MESSAGING_PROFILE_ID               Optional
//   NOTIFY_PHONE_ADMIN, NOTIFY_PHONE_OWNER    Mobiles that receive lead alerts
//   NOTIFY_PHONE_EXTRA                        Optional, comma-separated
//
// Credentials are never hard-coded here and never logged.
// ============================================================================

import { NextResponse } from 'next/server';
import { dbInsert, dbConfigured } from '@/lib/supabase';

const TELNYX_API_URL = 'https://api.telnyx.com/v2/messages';

function e164(phone: unknown): string | null {
  if (!phone) return null;
  const d = String(phone).replace(/\D/g, '');
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith('1')) return `+${d}`;
  return null;
}

function clean(v: unknown, max: number) {
  if (v === undefined || v === null) return '';
  // eslint-disable-next-line no-control-regex
  return String(v).replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

async function sendSms(to: string, text: string) {
  const apiKey = process.env.TELNYX_API_KEY;
  const from = process.env.TELNYX_PHONE_NUMBER;
  const profile = process.env.TELNYX_MESSAGING_PROFILE_ID;
  if (!apiKey || !from) return false;
  const payload: Record<string, string> = { from, to, text };
  if (profile) payload.messaging_profile_id = profile;
  try {
    const r = await fetch(TELNYX_API_URL, { method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!r.ok) {
      const data = await r.json().catch(() => ({}));
      console.error('Telnyx send failed:', data?.errors?.[0]?.detail || `HTTP ${r.status}`);
    }
    return r.ok;
  } catch (err) {
    console.error('Telnyx request threw:', (err as Error).message);
    return false;
  }
}

function recipients() {
  const raw = [process.env.NOTIFY_PHONE_ADMIN, process.env.NOTIFY_PHONE_OWNER, ...String(process.env.NOTIFY_PHONE_EXTRA || '').split(',')];
  return [...new Set(raw.map(e164).filter((x): x is string => Boolean(x)))];
}

const fmtDay = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));

  // Honeypot and speed check: bots fill hidden fields and submit instantly.
  if (clean(b.company, 100)) return NextResponse.json({ ok: true });
  const elapsed = Number(b.elapsed || 0);
  if (elapsed > 0 && elapsed < 2500) return NextResponse.json({ ok: true });

  const name = clean(b.name, 100);
  const phone = clean(b.phone, 25);
  if (!name || !phone) return NextResponse.json({ ok: false, error: 'Please add your name and phone number.' }, { status: 400 });
  if (!e164(phone)) return NextResponse.json({ ok: false, error: 'Please enter a valid 10-digit phone number.' }, { status: 400 });

  const estimateDay = /^\d{4}-\d{2}-\d{2}$/.test(String(b.estimate_day || '')) ? String(b.estimate_day) : null;
  const lead = {
    name,
    phone,
    zip: clean(b.zip, 12) || null,
    service: clean(b.service, 60) || null,
    notes: clean(b.message, 800) || null,
    estimate_day: estimateDay,
    estimate_window: clean(b.estimate_window, 40) || null,
    is_emergency: Boolean(b.is_emergency),
    page: clean(b.page, 200) || null,
    landing_page: clean(b.landing_page, 200) || null,
    visitor_id: clean(b.visitor_id, 60) || null,
    source: clean(b.source, 60) || null,
    medium: clean(b.medium, 40) || null,
    campaign: clean(b.campaign, 100) || null,
    referrer: clean(b.referrer, 300) || null,
    utm: b.utm && typeof b.utm === 'object' ? b.utm : {},
    user_agent: clean(req.headers.get('user-agent'), 300) || null,
    city: req.headers.get('x-vercel-ip-city') ? decodeURIComponent(req.headers.get('x-vercel-ip-city')!) : null,
    region: req.headers.get('x-vercel-ip-country-region'),
  };

  // SMS alert
  const when = lead.is_emergency ? 'EMERGENCY, COME NOW' : lead.estimate_day ? `${fmtDay(lead.estimate_day)}${lead.estimate_window ? `, ${lead.estimate_window}` : ''}` : 'Not picked, call to schedule';
  const isTest = Boolean(lead.service?.startsWith('Mold Testing'));
  const header = lead.is_emergency ? 'EMERGENCY LEAD' : isTest ? 'NEW MOLD TEST REQUEST' : 'NEW ESTIMATE REQUEST';
  const lines = [`${header} - Hal's Help At Last`, `Name: ${lead.name}`, `Phone: ${lead.phone}`, `When: ${when}`];
  if (lead.service) lines.push(`Service: ${lead.service}`);
  if (lead.zip) lines.push(`ZIP: ${lead.zip}`);
  if (lead.notes) lines.push(`Notes: ${lead.notes}`);
  if (lead.source) lines.push(`Source: ${lead.source}${lead.medium ? ` / ${lead.medium}` : ''}`);
  const text = lines.join('\n');

  const to = recipients();
  const sent = (await Promise.all(to.map((n) => sendSms(n, text)))).filter(Boolean).length;

  const saved = await dbInsert('hal_leads', { ...lead, sms_alerts_sent: sent });

  // If neither storage nor SMS worked, keep the lead in the function log so it is never lost.
  if (!saved.ok && sent === 0) console.log(`[lead-fallback] ${new Date().toISOString()} ${JSON.stringify({ name, phone, when, service: lead.service, zip: lead.zip, notes: lead.notes })}`);
  if (!dbConfigured()) console.warn('[lead] Supabase not configured; set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');

  return NextResponse.json({ ok: true });
}
