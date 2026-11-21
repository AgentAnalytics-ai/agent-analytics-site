import type { MetadataRoute } from 'next';
import { OFFERING_SLUGS } from '@/data/offerings';
import { getCitySlugs } from '@/lib/cityData';

const BASE = 'https://agentanalytics.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/services',
    '/offerings',
    '/contact',
    '/book',
    '/locations',
    '/roundtable',
    '/tools/ai-writer',
    '/client-offerings-2026.html',
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/offerings' || path === '/services' ? 0.9 : 0.7,
  }));

  const offerings: MetadataRoute.Sitemap = OFFERING_SLUGS.map((slug) => ({
    url: `${BASE}/offerings/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const locations: MetadataRoute.Sitemap = getCitySlugs().map((slug) => ({
    url: `${BASE}/locations/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...offerings, ...locations];
}
