// Browser-side tracking helpers. Safe to import from client components.
// Stores a visitor id, a session id and first-touch attribution (UTM / referrer)
// so every click and every lead can be tied back to where the visitor came from.

const VKEY = 'hhal_vid';
const SKEY = 'hhal_sid';
const AKEY = 'hhal_attr';

export type Attribution = { source: string; medium: string; campaign: string; referrer: string; landing_page: string; utm: Record<string, string> };

const rid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

function store(kind: 'local' | 'session') {
  try { return kind === 'local' ? window.localStorage : window.sessionStorage; } catch { return null; }
}

export function ids() {
  const l = store('local');
  const s = store('session');
  let v = l?.getItem(VKEY) || '';
  if (!v) { v = rid(); l?.setItem(VKEY, v); }
  let sid = s?.getItem(SKEY) || '';
  if (!sid) { sid = rid(); s?.setItem(SKEY, sid); }
  return { visitor_id: v, session_id: sid };
}

// First touch wins, so a visitor who came from Google and returns direct is still credited to Google.
export function attribution(): Attribution {
  const l = store('local');
  const saved = l?.getItem(AKEY);
  if (saved) { try { return JSON.parse(saved); } catch {} }
  const q = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'msclkid'].forEach((k) => { const v = q.get(k); if (v) utm[k] = v; });
  const ref = document.referrer && !document.referrer.includes(window.location.host) ? document.referrer : '';
  let source = utm.utm_source || '';
  let medium = utm.utm_medium || '';
  if (!source && utm.gclid) { source = 'google'; medium = 'cpc'; }
  if (!source && ref) {
    const h = (() => { try { return new URL(ref).hostname.replace(/^www\./, ''); } catch { return ref; } })();
    source = /chatgpt|openai/.test(h) ? 'chatgpt' : /perplexity/.test(h) ? 'perplexity' : /claude\.ai/.test(h) ? 'claude' : /google\./.test(h) ? 'google' : /bing\./.test(h) ? 'bing' : /facebook|fb\./.test(h) ? 'facebook' : h;
    medium = ['chatgpt', 'perplexity', 'claude'].includes(source) ? 'ai' : ['google', 'bing'].includes(source) ? 'organic' : 'referral';
  }
  if (!source) { source = 'direct'; medium = 'none'; }
  const a: Attribution = { source, medium, campaign: utm.utm_campaign || '', referrer: ref, landing_page: window.location.pathname, utm };
  l?.setItem(AKEY, JSON.stringify(a));
  return a;
}

export function track(event: string, data: { label?: string; zone?: string; target?: string; props?: Record<string, unknown> } = {}) {
  try {
    const a = attribution();
    const body = JSON.stringify({ event, path: window.location.pathname, ...ids(), source: a.source, medium: a.medium, campaign: a.campaign, referrer: a.referrer, landing_page: a.landing_page, ...data });
    if (navigator.sendBeacon) navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
    else fetch('/api/track', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true });
  } catch {}
}
