import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    // Public pages remain accessible to search crawlers, including OAI-SearchBot,
    // PerplexityBot and Claude-SearchBot. Training preferences are independent.
    // Admin/checkout use noindex instead of a crawl block so bots can see it.
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
