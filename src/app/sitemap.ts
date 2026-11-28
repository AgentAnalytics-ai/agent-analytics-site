import type { MetadataRoute } from 'next';
import { OFFERING_SLUGS } from '@/data/offerings';
import { getCitySlugs } from '@/lib/cityData';

const BASE = 'https://www.agentanalyticsai.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/offerings',
    '/contact',
    '/locations',
    '/#pricing',
  ]
    .filter((path) => !path.includes('#'))
    .map((path) => ({
      url: `${BASE}${path}`,
      lastModified: now,
      changeFrequency: path === '' ? 'weekly' : 'monthly',
      priority:
        path === ''
          ? 1
          : path === '/offerings' || path === '/locations'
            ? 0.9
            : 0.75,
    }));

  const offerings: MetadataRoute.Sitemap = OFFERING_SLUGS.map((slug) => ({
    url: `${BASE}/offerings/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    /** Website + client portal are primary SEO bets */
    priority: slug === 'website' || slug === 'client-portal' ? 0.95 : 0.8,
  }));

  const locations: MetadataRoute.Sitemap = getCitySlugs().map((slug) => ({
    url: `${BASE}/locations/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...offerings, ...locations];
}
