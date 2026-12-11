import type { MetadataRoute } from 'next'
import { links } from '@/data/brand'
import { treatments } from '@/data/treatments'
import { indexable, siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return []
  return ['/', ...links.map(link => link.href), ...treatments.map(item => '/zabiegi/' + item.slug)]
    .map(path => ({ url: new URL(path, siteUrl).href }))
}

