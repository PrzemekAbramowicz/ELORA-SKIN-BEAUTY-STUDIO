import type { MetadataRoute } from 'next'
import { indexable, siteUrl } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', ...(indexable ? { disallow: ['/rezerwacja', '/polityka-prywatnosci'] } : {}) },
    ...(indexable ? { sitemap: new URL('/sitemap.xml', siteUrl).href } : {}),
  }
}

