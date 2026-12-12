'use client';

import { useEffect, useRef, useState } from 'react';
import { site, hasPhone, telHref } from '@/lib/site';
import { track, ids, attribution } from '@/lib/track';

const SERVICES = [
  { v: 'Water Damage', c: 'blue' },
  { v: 'Mold Testing', c: 'green' },
  { v: 'Mold Removal', c: 'teal' },
  { v: 'Not Sure Yet', c: 'gray' },
];

const WINDOWS = ['Morning (8 To 12)', 'Afternoon (12 To 4)', 'Evening (4 To 8)', 'Any Time'];

type State = 'idle' | 'sending' | 'done' | 'error';
type Day = { key: string; label: string; sub: string; iso: string | null; emergency?: boolean };

function nextDays(): Day[] {
  const out: Day[] = [{ key: 'now', label: 'Emergency', sub: 'Come Now', iso: null, emergency: true }];
  const d = new Date();
  for (let i = 0; i < 7; i++) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    const iso = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : day.toLocaleDateString('en-US', { weekday: 'short' });
    out.push({ key: iso, label, sub: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), iso });
  }
  return out; // 8 options: fills a 4 x 2 grid
}

export default function LeadForm({ defaultService = '', title = 'Schedule A Free Estimate' }: { defaultService?: string; title?: string }) {
  const [service, setService] = useState(defaultService);
  const [day, setDay] = useState<Day | null>(null);
  const [win, setWin] = useState('');
  const [state, setState] = useState<State>('idle');
  const [error, setError] = useState('');
  const started = useRef(Date.now());
  const startedTracked = useRef(false);
  // Dates are built in the visitor's browser after load, so a page built days ago never shows stale dates.
  const [days, setDays] = useState<Day[]>([]);
  useEffect(() => setDays(nextDays()), []);

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('service');
      if (q === 'mold-test') setService(`Mold Testing (${site.popupOffer.headline})`);
    } catch {}
  }, []);

  const onFirstTouch = () => {
    if (startedTracked.current) return;
    startedTracked.current = true;
    track('form_start');
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    if (!name || !phone) {
      setError('Please add your name and phone number.');
      setState('error');
      return;
    }
    const a = attribution();
    const body = {
      name,
      phone,
      zip: String(fd.get('zip') || ''),
      message: String(fd.get('message') || ''),
      company: String(fd.get('company') || ''),
      service,
      estimate_day: day?.iso || null,
      estimate_window: day?.emergency ? 'Emergency' : win,
      is_emergency: Boolean(day?.emergency),
      page: window.location.pathname,
      elapsed: Date.now() - started.current,
      visitor_id: ids().visitor_id,
      ...a,
    };
    setState('sending');
    setError('');
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      track('lead_submit', { label: service || 'Not Selected', props: { emergency: body.is_emergency, day: body.estimate_day, window: body.estimate_window } });
      setState('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setState('error');
    }
  }

  if (state === 'done') {
    const when = day?.emergency ? 'We will call you right away.' : day ? `We will call to confirm your estimate for ${day.label === 'Today' || day.label === 'Tomorrow' ? day.label.toLowerCase() : `${day.label}, ${day.sub}`}${win && win !== 'Any Time' ? `, ${win.split(' (')[0].toLowerCase()}` : ''}.` : 'We will call you shortly to set up your free estimate.';
    return (
      <div className="lead-form lead-done" role="status">
        <div className="done-check" aria-hidden>✓</div>
        <h3>You&apos;re All Set</h3>
        <p>{when}</p>
        {hasPhone && <p>Need us sooner? <a href={telHref}>Call {site.phoneDisplay}</a></p>}
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} onFocusCapture={onFirstTouch} onClickCapture={onFirstTouch} noValidate>
      <h3>{title}</h3>
      <p className="form-sub">Free estimates, 7 days a week. Open 24/7 for emergencies.</p>

      <fieldset className="choice-group">
        <legend>What Do You Need Help With?</legend>
        <div className="choices">
          {SERVICES.map((o) => {
            const active = service.startsWith(o.v);
            return (
              <button type="button" key={o.v} className={`choice choice-${o.c} ${active ? 'active' : ''}`} aria-pressed={active} onClick={() => setService(o.v)}>
                {o.v}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="choice-group">
        <legend>When Should We Come Out?</legend>
        <div className="day-grid">
          {days.length === 0 && Array.from({ length: 8 }, (_, i) => <span key={i} className="day day-skeleton" aria-hidden><b>&nbsp;</b><span>&nbsp;</span></span>)}
          {days.map((d) => {
            const active = day?.key === d.key;
            return (
              <button type="button" key={d.key} className={`day ${d.emergency ? 'day-urgent' : ''} ${active ? 'active' : ''}`} aria-pressed={active} onClick={() => setDay(d)}>
                <b>{d.label}</b>
                <span>{d.sub}</span>
              </button>
            );
          })}
        </div>
        {day && !day.emergency && (
          <div className="window-grid">
            {WINDOWS.map((w) => (
              <button type="button" key={w} className={`choice choice-blue ${win === w ? 'active' : ''}`} aria-pressed={win === w} onClick={() => setWin(w)}>
                {w}
              </button>
            ))}
          </div>
        )}
      </fieldset>

      <div className="form-row">
        <label><span>Name</span><input name="name" autoComplete="name" required /></label>
        <label><span>Phone</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
      </div>
      <div className="form-row">
        <label><span>ZIP Code</span><input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={10} /></label>
        <label className="hp" aria-hidden><span>Company</span><input name="company" tabIndex={-1} autoComplete="off" /></label>
        <label><span>Notes (Optional)</span><input name="message" placeholder="Leak, smell, spots, flood..." /></label>
      </div>

      {state === 'error' && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-green btn-block" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending...' : day?.emergency ? 'Request Emergency Help' : 'Schedule My Free Estimate'}
      </button>
      <p className="form-consent">By submitting, you agree we may call or text you about your request. Reply STOP to opt out.</p>
    </form>
  );
}
