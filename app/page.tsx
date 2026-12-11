import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { ButtonLink, Photo, TextLink } from '@/components/ui/editorial'
import { FAQ, Reviews } from '@/components/ui/interactive'
import { Experience, Team, Values } from '@/components/sections/studio'
import { CampaignMotion } from '@/components/experience/campaign-motion'
import { ScrollGallery } from '@/components/experience/scroll-gallery'
import { EditorialMotion } from '@/components/experience/editorial-motion'
import { EloraMark } from '@/components/layout/mark'
import { treatments } from '@/data/treatments'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('Strona główna', 'ÉLORA to studio kosmetologii w Warszawie. Odkryj świadomą pielęgnację skóry, masaż Kobido i indywidualnie dobierane rytuały.', '/')

const chapters = [
  ['Poznaj swoją skórę', 'Każda skóra jest inna.', 'Zaczynamy od rozmowy o tym, czego doświadcza Twoja skóra i jak dbasz o nią na co dzień.'],
  ['Odkryj świadomą pielęgnację', 'Pielęgnacja zaczyna się od zrozumienia.', 'Wyjaśniamy, co może wspierać Twoją skórę i wspólnie wybieramy kolejne kroki.'],
  ['Twój indywidualny rytuał', 'Piękno na Twoich zasadach.', 'Układamy pielęgnację, która pasuje do potrzeb skóry i do rytmu Twojej codzienności.'],
]
const exhibits = [
  { slug: 'rytual-nawilzajacy', title: 'Rytuał\nnawilżający', tone: 'lilac' },
  { slug: 'masaz-kobido', title: 'Masaż\nKobido', tone: 'orchid' },
  { slug: 'rytual-elora-signature', title: 'ÉLORA\nSignature', tone: 'pearl' },
]

export default function Home() {
  return <>
    <CampaignMotion>
      <section className="campaign-hero" aria-labelledby="hero-title">
        <div className="wrap campaign-hero-inner">
          <div className="campaign-copy">
            <p className="kicker hero-kicker"><i /> THE FUTURE OF BEAUTY</p>
            <h1 id="hero-title">
              <span><span>Piękno.</span></span>
              <span><span>W nowym</span></span>
              <span><span>wymiarze.</span></span>
            </h1>
            <p className="campaign-intro">Kosmetologia i świadoma pielęgnacja skóry. Rytuały dopasowane do Ciebie.</p>
            <div className="campaign-actions">
              <ButtonLink href="/zabiegi">Odkryj zabiegi</ButtonLink>
              <ButtonLink href="/rezerwacja" variant="outline">Umów wizytę</ButtonLink>
            </div>
          </div>
          <div className="campaign-bottom">
            <p className="kicker campaign-location"><EloraMark /> SKIN &amp; BEAUTY STUDIO <span>WARSZAWA, PL</span></p>
            <a className="campaign-scroll kicker" href="#filozofia"><span className="orbit-button"><ArrowDown size={16} aria-hidden="true" /></span>POZNAJ NASZE PODEJŚCIE</a>
          </div>
        </div>
      </section>
      <section className="story" id="filozofia" data-surface="dark" aria-label="Od konsultacji do pielęgnacji">
        <div className="story-sticky">
          <div className="wrap story-inner">
            <div className="story-steps">
              {chapters.map(([label, title, copy], index) => <article className="story-step" data-step={index} key={label}>
                <p className="kicker"><i /> {label}</p>
                <h2>{title}</h2><p>{copy}</p>
              </article>)}
            </div>
            <div className="story-rail" aria-hidden="true"><span>01</span><span>02</span><span>03</span><i /></div>
          </div>
        </div>
      </section>
    </CampaignMotion>
    <ScrollGallery count={exhibits.length}>
      {exhibits.map(({ slug, title, tone }) => {
        const treatment = treatments.find(item => item.slug === slug)!
        return <article className="gallery-slide" data-gallery-tone={tone} key={slug}>
          <div className="wrap gallery-layout">
            <div className="gallery-copy">
              <p className="kicker">{treatment.category}</p>
              <h2>{title.split('\n').map(line => <span key={line}>{line}</span>)}</h2>
              <p>{treatment.description}</p>
              <div className="gallery-detail"><span>{treatment.duration} min</span><span>{treatment.price} zł</span></div>
              <ButtonLink href={'/zabiegi/' + slug}>Poznaj zabieg</ButtonLink>
            </div>
            <Photo name={treatment.image} alt={treatment.alt} className="gallery-photo" sizes="(max-width: 760px) 90vw, 55vw" />
          </div>
        </article>
      })}
    </ScrollGallery>
    <div className="gallery-exit"><div className="wrap"><p>Zabiegi twarzy, masaże, oprawa oka i konsultacje.</p><ButtonLink href="/zabiegi" variant="outline">Zobacz cały katalog</ButtonLink></div></div>
    <section className="skin-manifesto" data-surface="dark">
      <Photo name="gloss" className="skin-photo" sizes="100vw" />
      <div className="wrap manifesto-copy">
        <p className="kicker"><i /> FILOZOFIA SKÓRY</p>
        <h2><span className="manifesto-line"><span>Nie ma jednej</span></span><span className="manifesto-line"><span>definicji piękna.</span></span><span className="manifesto-line"><span>Jest Twoja.</span></span></h2>
        <TextLink href="/o-nas">Poznaj studio</TextLink>
      </div>
    </section>
    <Experience /><Values /><Team /><Reviews /><FAQ />
    <div className="wrap home-booking"><p>Pierwsza wizyta zaczyna się od rozmowy.</p><Link className="text-link" href="/rezerwacja?zabieg=konsultacja-kosmetologiczna">Umów konsultację <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    <EditorialMotion />
  </>
}
