import type { Metadata } from 'next'
import { brand } from '@/data/brand'

export const siteUrl = new URL(process.env.SITE_URL ?? 'http://localhost:3000')
export const indexable = process.env.SITE_INDEXABLE === 'true'

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: path === '/' ? { absolute: brand.name } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: path === '/' ? brand.name : `${title} | ÉLORA`, description, url: path,
      locale: 'pl_PL', type: 'website', siteName: brand.name,
      images: [{ url: '/images/og/og-image.jpg', width: 1200, height: 630, alt: 'ÉLORA Skin & Beauty Studio' }],
    },
  }
}

