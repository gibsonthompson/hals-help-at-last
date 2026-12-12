'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/track';

// Which part of the page a click came from: header, footer, mobile bar, popup, or the nearest section heading.
function zoneOf(el: Element): string {
  if (el.closest('.site-header')) return 'Header';
  if (el.closest('.site-footer')) return 'Footer';
  if (el.closest('.mobile-bar')) return 'Mobile Bar';
  if (el.closest('.popup')) return 'Popup';
  if (el.closest('.cta-band')) return 'Bottom CTA';
  const section = el.closest('section');
  const h = section?.querySelector('h1, h2');
  return (h?.textContent || 'Page').trim().slice(0, 60);
}

export default function Tracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;
    track('page_view');
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest('a, button');
      if (!a || window.location.pathname.startsWith('/admin')) return;
      const href = a.getAttribute('href') || '';
      const label = (a.textContent || '').trim().slice(0, 60);
      const zone = zoneOf(a);
      if (href.startsWith('tel:')) track('call_click', { label, zone, target: href });
      else if (href.startsWith('sms:')) track('text_click', { label, zone, target: href });
      else if (href.includes('#estimate') || a.hasAttribute('data-cta')) track('estimate_click', { label, zone, target: href });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
