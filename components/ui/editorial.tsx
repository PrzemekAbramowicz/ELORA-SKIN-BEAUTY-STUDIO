import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getImage } from '@/data/images'

export function Photo({ name, alt, className = '', sizes = '(max-width: 700px) 100vw, 50vw', priority = false }: {
  name: string; alt?: string; className?: string; sizes?: string; priority?: boolean
}) {
  const asset = getImage(name)
  return <div className={`photo ${className}`}><Image
    src={asset.src} alt={alt ?? asset.alt} fill sizes={sizes} preload={priority}
    style={{ objectPosition: asset.position }}
  /></div>
}

export function ButtonLink({ href, children, variant = '' }: { href: string; children: React.ReactNode; variant?: string }) {
  return <Link href={href} className={`button ${variant}`}>{children}<ArrowUpRight size={17} aria-hidden="true" /></Link>
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-link">{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return <section className="wrap page-intro">
    <p className="kicker ruled">{label}</p><h1>{title}</h1><p className="lead">{children}</p>
  </section>
}

