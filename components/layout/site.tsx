import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { brand, links } from '@/data/brand'
import { Navigation } from './navigation'
import { EloraMark } from './mark'

export function Logo() {
  return <Link className="brand" href="/">
    <EloraMark />
    <span>ÉLORA</span>{' '}<small>Skin &amp; Beauty Studio</small>
  </Link>
}

export function Header() {
  return <header className="site-header"><div className="site-header-inner"><Logo /><Navigation /></div></header>
}

export function Footer() {
  return <footer className="site-footer" data-surface="dark">
    <div className="wrap">
      <div className="footer-hero">
        <EloraMark className="footer-orbit" />
        <p className="kicker"><i /> WARSZAWA · SKIN &amp; BEAUTY STUDIO</p>
        <h2>Twój kolejny krok<br />do <em>piękna.</em></h2>
        <Link className="button light" href="/rezerwacja">Umów wizytę <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="footer-grid">
        <nav aria-label="Nawigacja stopki">{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
        <div><p className="kicker">Odwiedź nas</p><p>{brand.city}, Polska<br />{brand.hours[0]}<br />{brand.hours[1]}</p></div>
        <div><p className="kicker">Kontakt</p><p>{brand.email}<br /><small>Adres demonstracyjny</small></p></div>
      </div>
      <div className="footer-mark" aria-hidden="true">ÉLORA</div>
      <div className="footer-bottom"><span>© ÉLORA Skin &amp; Beauty Studio · Projekt demonstracyjny</span><Link href="/polityka-prywatnosci">Polityka prywatności</Link></div>
    </div>
  </footer>
}
