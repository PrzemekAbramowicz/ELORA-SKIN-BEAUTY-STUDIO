import type { Metadata } from 'next'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/sora'
import 'lenis/dist/lenis.css'
import './globals.css'
import './campaign.css'
import './pages.css'
import { Header, Footer } from '@/components/layout/site'
import { SmoothScroll } from '@/components/layout/smooth-scroll'
import { RevealObserver } from '@/components/ui/interactive'
import { brand } from '@/data/brand'
import { indexable, siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: brand.name, template: '%s | ÉLORA' },
  description: 'Studio kosmetologii i świadomej pielęgnacji skóry w Warszawie.',
  robots: { index: indexable, follow: indexable },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl">
    <body>
      <a className="skip" href="#tresc">Przejdź do treści</a>
      <Header />
      <main id="tresc">{children}</main>
      <Footer />
      <SmoothScroll />
      <RevealObserver />
    </body>
  </html>
}
