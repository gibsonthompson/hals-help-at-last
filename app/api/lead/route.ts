// ============================================================================
// POST /api/lead
// Website quote requests, sent as SMS alerts via Telnyx (same setup as Splash Restoration).
//
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   TELNYX_API_KEY               Telnyx API v2 key
//   TELNYX_PHONE_NUMBER          Sending number in E.164, e.g. +14705551234
//   TELNYX_MESSAGING_PROFILE_ID  Telnyx messaging profile id (optional)
//   NOTIFY_PHONE_ADMIN           Mobile that receives lead alerts
//   NOTIFY_PHONE_OWNER           Mobile that receives lead alerts
//   NOTIFY_PHONE_EXTRA           Optional, comma-separated extra recipients
//
// Credentials are never hard-coded here and never logged.
// Until the env vars are set, leads are still captured in the Vercel function logs.
// ============================================================================

import { NextResponse } from 'next/server';

const TELNYX_API_URL = 'https://api.telnyx.com/v2/messages';
const MAX = { name: 100, phone: 25, zip: 12, service: 60, message: 800, page: 120 };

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
  if (!apiKey || !from) return { ok: false, error: 'not_configured' };
  const payload: Record<string, string> = { from, to, text };
  if (profile) payload.messaging_profile_id = profile;
  try {
    const r = await fetch(TELNYX_API_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!r.ok) {
      const data = await r.json().catch(() => ({}));
      console.error('Telnyx send failed:', data?.errors?.[0]?.detail || `HTTP ${r.status}`);
      return { ok: false };
    }
    return { ok: true };
  } catch (err) {
    console.error('Telnyx request threw:', (err as Error).message);
    return { ok: false };
  }
}

function recipients() {
  const raw = [process.env.NOTIFY_PHONE_ADMIN, process.env.NOTIFY_PHONE_OWNER, ...String(process.env.NOTIFY_PHONE_EXTRA || '').split(',')];
  return [...new Set(raw.map(e164).filter((x): x is string => Boolean(x)))];
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));

  // Honeypot and speed check: bots fill hidden fields and submit instantly.
  if (clean(body.company, 100)) return NextResponse.json({ ok: true });
  const elapsed = Number(body.elapsed || 0);
  if (elapsed > 0 && elapsed < 2500) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, MAX.name),
    phone: clean(body.phone, MAX.phone),
    zip: clean(body.zip, MAX.zip),
    service: clean(body.service, MAX.service),
    message: clean(body.message, MAX.message),
    page: clean(body.page, MAX.page),
  };

  if (!lead.name || !lead.phone) return NextResponse.json({ ok: false, error: 'Please add your name and phone number.' }, { status: 400 });
  if (!e164(lead.phone)) return NextResponse.json({ ok: false, error: 'Please enter a valid 10-digit phone number.' }, { status: 400 });

  const lines = ["NEW LEAD - Hal's Help At Last", `Name: ${lead.name}`, `Phone: ${lead.phone}`];
  if (lead.zip) lines.push(`ZIP: ${lead.zip}`);
  if (lead.service) lines.push(`Service: ${lead.service}`);
  if (lead.message) lines.push(`Notes: ${lead.message}`);
  if (lead.page) lines.push(`Page: ${lead.page}`);
  const text = lines.join('\n');

  const to = recipients();
  const results = await Promise.all(to.map((n) => sendSms(n, text)));
  const delivered = results.filter((r) => r.ok).length;

  // Lead is always recorded in the function log so nothing is lost if SMS is not set up yet.
  console.log(`[lead] ${new Date().toISOString()} ${JSON.stringify(lead)} sms ${delivered}/${to.length}`);

  return NextResponse.json({ ok: true });
}
