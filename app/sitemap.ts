import type { MetadataRoute } from 'next';
import { abs, site } from '@/lib/site';
import { services, servicePath } from '@/lib/services';
import { areas, areaPath, areaImageName } from '@/lib/areas';
import { guides, guidePath, guideImageName } from '@/lib/guides';
import { img } from '@/lib/images';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; image?: string }[] = [
    { path: '/', priority: 1 },
    { path: '/services', priority: 0.9 },
    ...services.map((s) => ({ path: servicePath(s.slug), priority: 0.9, image: img(s.image) })),
    { path: '/service-areas', priority: 0.8 },
    ...areas.map((a) => ({ path: areaPath(a.slug), priority: 0.8, image: img(areaImageName(a), a.image) })),
    { path: '/guides', priority: 0.7 },
    ...guides.map((g) => ({ path: guidePath(g.slug), priority: 0.7, image: img(guideImageName(g), g.image) })),
    { path: '/faq', priority: 0.7 },
    { path: '/about', priority: 0.6 },
    { path: '/contact', priority: 0.6 },
    { path: '/privacy-policy', priority: 0.2 },
  ];
  return pages.map((p) => ({
    url: abs(p.path),
    lastModified: site.updated,
    changeFrequency: 'monthly',
    priority: p.priority,
    ...(p.image ? { images: [abs(p.image)] } : {}),
  }));
}
