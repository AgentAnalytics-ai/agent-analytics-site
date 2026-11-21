import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/test', '/style-guide'],
      },
    ],
    sitemap: 'https://agentanalytics.com/sitemap.xml',
    host: 'https://agentanalytics.com',
  };
}
