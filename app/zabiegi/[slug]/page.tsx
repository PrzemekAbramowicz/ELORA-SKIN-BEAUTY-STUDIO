import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ButtonLink, Photo, TextLink } from '@/components/ui/editorial'
import { treatments } from '@/data/treatments'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return treatments.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const treatment = treatments.find(item => item.slug === slug)
  if (!treatment) return {}
  return pageMetadata(treatment.name, treatment.description, '/zabiegi/' + slug)
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params
  const treatment = treatments.find(item => item.slug === slug)
  if (!treatment) notFound()
  const related = treatments.filter(item => item.slug !== slug)
    .sort((a, b) => Number(b.category === treatment.category) - Number(a.category === treatment.category))
    .slice(0, 3)

  return <div className="wrap">
    <nav className="breadcrumb" aria-label="Ścieżka nawigacji"><Link href="/">Strona główna</Link><span aria-hidden="true">/</span><Link href="/zabiegi">Zabiegi</Link><span aria-hidden="true">/</span><span aria-current="page">{treatment.name}</span></nav>
    <section className="split treatment-hero">
      <div><p className="kicker ruled">{treatment.category}</p><h1>{treatment.name}</h1><p className="lead">{treatment.description}</p>
        <dl className="treatment-facts"><div><dt>Cena</dt><dd>{treatment.price} zł</dd></div><div><dt>Czas orientacyjny</dt><dd>{treatment.duration} min</dd></div></dl>
        <ButtonLink href={`/rezerwacja?zabieg=${slug}`}>Umów ten zabieg</ButtonLink>
      </div>
      <Photo name={treatment.image} alt={treatment.alt} priority />
    </section>
    <section className="section detail-grid">
      <div><h2>Dla kogo?</h2><p>{treatment.suitable}</p><h3>Konsultacja przed zabiegiem</h3><p>Przed rozpoczęciem pytamy o stan skóry, stosowane preparaty i niedawne zabiegi. Na tej podstawie omawiamy przeciwwskazania i w razie potrzeby proponujemy inny termin lub rodzaj pielęgnacji.</p></div>
      <div><h2>Przebieg wizyty</h2><ol className="steps-list">{treatment.steps.map(step => <li key={step}>{step}</li>)}</ol></div>
    </section>
    <section className="section related"><p className="kicker ruled">POZNAJ TAKŻE</p><h2>Powiązane zabiegi</h2><div className="related-grid">
      {related.map(item => <article key={item.slug}><Photo name={item.image} alt={item.alt} sizes="(max-width: 650px) 90vw, 30vw" /><h3><TextLink href={'/zabiegi/' + item.slug}>{item.name}</TextLink></h3></article>)}
    </div></section>
  </div>
}

