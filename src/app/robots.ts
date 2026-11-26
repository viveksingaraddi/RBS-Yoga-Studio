import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://rbsyogastudio.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/portal/',
          '/admin/',
          '/api/',
          '/activate',
          '/schedule/book/',
          '/memberships/checkout/',
        ],
      },
      // Search crawlers specific rules
      {
        userAgent: ['Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot'],
        allow: '/',
        disallow: ['/portal/', '/admin/', '/api/'],
      },
      // AI Crawlers for search discovery (e.g., OAI-SearchBot, PerplexityBot)
      {
        userAgent: ['OAI-SearchBot', 'PerplexityBot'],
        allow: ['/', '/programs', '/schedule', '/memberships', '/gallery', '/contact', '/about', '/llms.txt'],
        disallow: ['/portal/', '/admin/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
