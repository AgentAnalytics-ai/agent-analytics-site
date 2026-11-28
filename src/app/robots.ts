import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/test',
          '/style-guide',
          '/tools/',
          '/roundtable',
          '/book',
        ],
      },
    ],
    sitemap: 'https://www.agentanalyticsai.com/sitemap.xml',
    host: 'https://www.agentanalyticsai.com',
  };
}
