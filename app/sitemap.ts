import type { MetadataRoute } from 'next';
import { abs, site } from '@/lib/site';

const pages: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/mold-testing', priority: 1 },
  { path: '/mold-remediation', priority: 0.9 },
  { path: '/water-damage-restoration', priority: 0.9 },
  { path: '/faq', priority: 0.8 },
  { path: '/about', priority: 0.6 },
  { path: '/contact', priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: abs(p.path), lastModified: site.updated, changeFrequency: 'monthly', priority: p.priority }));
}
