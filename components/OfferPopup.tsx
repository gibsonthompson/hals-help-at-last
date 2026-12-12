'use client';

import { useEffect, useState } from 'react';
import { site, hasPhone, telHref } from '@/lib/site';
import { track } from '@/lib/track';

const KEY = 'hhal_offer_seen_v1';

// Shown once per visitor (after a delay or when they move to leave), never again after it is closed.
export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const offer = site.popupOffer;

  useEffect(() => {
    if (!offer.enabled) return;
    let seen = false;
    try { seen = localStorage.getItem(KEY) === '1'; } catch {}
    if (seen) return;
    if (window.location.pathname.startsWith('/contact') || window.location.pathname.startsWith('/admin')) return;

    const show = () => {
      setOpen(true);
      track('popup_shown');
      try { localStorage.setItem(KEY, '1'); } catch {}
      cleanup();
    };
    const timer = window.setTimeout(show, offer.delayMs);
    const onLeave = (e: MouseEvent) => { if (e.clientY <= 0) show(); };
    document.addEventListener('mouseout', onLeave);
    function cleanup() {
      window.clearTimeout(timer);
      document.removeEventListener('mouseout', onLeave);
    }
    return cleanup;
  }, [offer.enabled, offer.delayMs]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); track('popup_close'); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => { setOpen(false); track('popup_close'); };

  if (!open) return null;

  return (
    <div className="popup-backdrop" onClick={close}>
      <div className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" aria-label="Close" onClick={close}>×</button>
        <img src="/logo-mark.png" alt="" width={54} height={62} className="popup-logo" />
        <p className="popup-eyebrow">Limited Offer</p>
        <h2 id="popup-title">{offer.headline}</h2>
        <p>{offer.body}</p>
        <div className="popup-actions">
          <a href="/contact?service=mold-test#estimate" className="btn btn-green btn-block" onClick={() => { setOpen(false); track('popup_claim'); }}>Claim The {offer.headline}</a>
          {hasPhone && <a href={telHref} className="btn btn-ghost btn-block">Call {site.phoneDisplay}</a>}
        </div>
        <button className="popup-skip" onClick={close}>No Thanks</button>
      </div>
    </div>
  );
}
