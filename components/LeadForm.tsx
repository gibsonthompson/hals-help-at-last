'use client';

import { useEffect, useRef, useState } from 'react';
import { site, hasPhone, telHref } from '@/lib/site';

const OPTIONS = [
  { v: 'Water Damage', c: 'blue' },
  { v: 'Mold Testing', c: 'green' },
  { v: 'Mold Removal', c: 'teal' },
  { v: 'Not Sure Yet', c: 'gray' },
];

type State = 'idle' | 'sending' | 'done' | 'error';

export default function LeadForm({ defaultService = '', title = 'Get A Quote' }: { defaultService?: string; title?: string }) {
  const [service, setService] = useState(defaultService);
  const [state, setState] = useState<State>('idle');
  const [error, setError] = useState('');
  const started = useRef(Date.now());

  // The popup links here with ?service=mold-test, so the right choice is already selected.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('service');
      if (q === 'mold-test') setService(`Mold Testing (${site.popupOffer.headline})`);
    } catch {}
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      name: String(fd.get('name') || ''),
      phone: String(fd.get('phone') || ''),
      zip: String(fd.get('zip') || ''),
      message: String(fd.get('message') || ''),
      company: String(fd.get('company') || ''),
      service,
      page: window.location.pathname,
      elapsed: Date.now() - started.current,
    };
    if (!body.name.trim() || !body.phone.trim()) {
      setError('Please add your name and phone number.');
      setState('error');
      return;
    }
    setState('sending');
    setError('');
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      setState('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="lead-form lead-done" role="status">
        <div className="done-check" aria-hidden>✓</div>
        <h3>Got It, Thanks!</h3>
        <p>We received your request and will reach out shortly.</p>
        {hasPhone && <p>Need us sooner? <a href={telHref}>Call {site.phoneDisplay}</a></p>}
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate>
      <h3>{title}</h3>
      <p className="form-sub">Tell us what is going on. We will get back to you with next steps and a price.</p>

      <fieldset className="choice-group">
        <legend>What Do You Need Help With?</legend>
        <div className="choices">
          {OPTIONS.map((o) => {
            const active = service.startsWith(o.v);
            return (
              <button type="button" key={o.v} className={`choice choice-${o.c} ${active ? 'active' : ''}`} aria-pressed={active} onClick={() => setService(o.v)}>
                {o.v}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="form-row">
        <label>
          <span>Name</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>ZIP Code</span>
          <input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={10} />
        </label>
        <label className="hp" aria-hidden>
          <span>Company</span>
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
        <label>
          <span>Notes (Optional)</span>
          <input name="message" placeholder="Leak, smell, spots, recent flood..." />
        </label>
      </div>

      {state === 'error' && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-green btn-block" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending...' : 'Request My Quote'}
      </button>
    </form>
  );
}
