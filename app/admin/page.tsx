import type { Metadata } from 'next';
import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { isAdmin } from '@/lib/admin-auth';
import { dbSelect, dbUpdate, dbConfigured } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: "Admin | Hal's Help At Last", robots: { index: false, follow: false } };

type Lead = {
  id: string; created_at: string; status: string; name: string; phone: string; zip: string | null; service: string | null; notes: string | null;
  estimate_day: string | null; estimate_window: string | null; is_emergency: boolean; page: string | null; source: string | null; medium: string | null; sms_alerts_sent: number;
};
type Ev = { event: string; path: string | null; zone: string | null; source: string | null; visitor_id: string | null };

const STATUSES = ['new', 'contacted', 'scheduled', 'won', 'lost'] as const;
const RANGES = [7, 30, 90, 365];

async function setStatus(fd: FormData) {
  'use server';
  if (!(await isAdmin())) return;
  const id = String(fd.get('id') || '');
  const status = String(fd.get('status') || '');
  if (!/^[0-9a-f-]{36}$/.test(id) || !STATUSES.includes(status as (typeof STATUSES)[number])) return;
  await dbUpdate('hal_leads', `id=eq.${id}`, { status, updated_at: new Date().toISOString() });
  revalidatePath('/admin');
}

const fmt = (iso: string) => new Date(iso).toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const fmtDay = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

function countBy<T>(rows: T[], key: (r: T) => string | null) {
  const m = new Map<string, number>();
  rows.forEach((r) => { const k = key(r) || '(none)'; m.set(k, (m.get(k) || 0) + 1); });
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ d?: string; error?: string }> }) {
  const sp = await searchParams;

  if (!(await isAdmin())) {
    return (
      <section className="admin-login">
        <form method="post" action="/api/admin/login" className="lead-form">
          <h3>Admin Login</h3>
          {!process.env.ADMIN_PASSWORD && <p className="form-error">Set ADMIN_PASSWORD in Vercel to enable this page.</p>}
          {sp.error && <p className="form-error">Wrong password.</p>}
          <label><span>Password</span><input name="password" type="password" autoFocus required /></label>
          <button className="btn btn-green btn-block">Log In</button>
        </form>
      </section>
    );
  }

  const days = RANGES.includes(Number(sp.d)) ? Number(sp.d) : 30;
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const [leads, events] = await Promise.all([
    dbSelect<Lead>('hal_leads', `select=*&created_at=gte.${since}&order=created_at.desc&limit=500`),
    dbSelect<Ev>('hal_site_events', `select=event,path,zone,source,visitor_id&created_at=gte.${since}&limit=100000`),
  ]);

  const calls = events.filter((e) => e.event === 'call_click');
  const texts = events.filter((e) => e.event === 'text_click');
  const estClicks = events.filter((e) => e.event === 'estimate_click');
  const views = events.filter((e) => e.event === 'page_view');
  const visitors = new Set(views.map((v) => v.visitor_id)).size;
  const contactClicks = [...calls, ...texts, ...estClicks];

  const kpis = [
    { k: 'Estimate Requests', v: leads.length, s: `${leads.filter((l) => l.is_emergency).length} emergency`, c: 0 },
    { k: 'Call Button Clicks', v: calls.length, s: `${texts.length} text clicks`, c: 1 },
    { k: 'Estimate Button Clicks', v: estClicks.length, s: `${events.filter((e) => e.event === 'form_start').length} started the form`, c: 2 },
    { k: 'Visitors', v: visitors, s: `${views.length} page views`, c: 3 },
  ];

  const leadSources = countBy(leads, (l) => l.source);
  const visitorSources = countBy([...new Map(views.map((v) => [v.visitor_id, v])).values()], (v) => v.source);

  return (
    <section className="admin">
      <div className="wrap">
        <div className="admin-top">
          <h1>Hal&apos;s Dashboard</h1>
          <div className="range">
            {RANGES.map((r) => <Link key={r} href={`/admin?d=${r}`} className={r === days ? 'active' : ''}>{r === 365 ? '1 Year' : `${r} Days`}</Link>)}
            <a href="/api/admin/login" className="logout">Log Out</a>
          </div>
        </div>
        {!dbConfigured() && <p className="form-error">Supabase is not connected. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel.</p>}

        <div className="kpi-grid">
          {kpis.map((k) => <div key={k.k} className={`kpi tint-${k.c}`}><span>{k.k}</span><b>{k.v}</b><small>{k.s}</small></div>)}
        </div>

        <div className="admin-panel">
          <h2>Estimate Requests</h2>
          {leads.length === 0 ? <p className="empty">No estimate requests in this range yet.</p> : (
            <div className="lead-list">
              {leads.map((l) => (
                <div key={l.id} className={`lead-row ${l.is_emergency ? 'urgent' : ''}`}>
                  <div className="lead-main">
                    <div className="lead-name">
                      <b>{l.name}</b>
                      <a href={`tel:${l.phone}`}>{l.phone}</a>
                      {l.is_emergency && <span className="tag tag-red">Emergency</span>}
                      {l.service && <span className="tag tag-blue">{l.service}</span>}
                    </div>
                    <div className="lead-meta">
                      <span className="tag tag-green">{l.is_emergency ? 'Come Now' : l.estimate_day ? `${fmtDay(l.estimate_day)}${l.estimate_window ? `, ${l.estimate_window}` : ''}` : 'No Time Picked'}</span>
                      {l.zip && <span className="tag">ZIP {l.zip}</span>}
                      <span className="tag tag-teal">{l.source || 'direct'}{l.medium ? ` / ${l.medium}` : ''}</span>
                      {l.page && <span className="tag">From {l.page}</span>}
                      <span className="muted">{fmt(l.created_at)}</span>
                    </div>
                    {l.notes && <p className="lead-notes">{l.notes}</p>}
                  </div>
                  <form action={setStatus} className="status-row">
                    <input type="hidden" name="id" value={l.id} />
                    {STATUSES.map((s) => (
                      <button key={s} name="status" value={s} className={`status status-${s} ${l.status === s ? 'active' : ''}`}>{s[0].toUpperCase() + s.slice(1)}</button>
                    ))}
                  </form>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="admin-grid">
          <div className="admin-panel">
            <h2>Contact Clicks By Page</h2>
            <Table rows={countBy(contactClicks, (e) => e.path)} empty="No call, text or estimate clicks yet." />
          </div>
          <div className="admin-panel">
            <h2>Clicks By Section</h2>
            <Table rows={countBy(contactClicks, (e) => e.zone)} empty="No clicks yet." />
          </div>
          <div className="admin-panel">
            <h2>Visitors By Source</h2>
            <Table rows={visitorSources} empty="No visits yet." />
          </div>
          <div className="admin-panel">
            <h2>Leads By Source</h2>
            <Table rows={leadSources} empty="No leads yet." />
          </div>
        </div>
      </div>
    </section>
  );
}

function Table({ rows, empty }: { rows: [string, number][]; empty: string }) {
  if (!rows.length) return <p className="empty">{empty}</p>;
  const max = rows[0][1];
  return (
    <ul className="bar-list">
      {rows.slice(0, 12).map(([k, v]) => (
        <li key={k}><span className="bar-label">{k}</span><span className="bar"><i style={{ width: `${(v / max) * 100}%` }} /></span><b>{v}</b></li>
      ))}
    </ul>
  );
}
