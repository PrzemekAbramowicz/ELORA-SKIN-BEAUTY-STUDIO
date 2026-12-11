'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { categories, treatments } from '@/data/treatments'
import { ButtonLink, Photo } from '@/components/ui/editorial'

export function Catalog() {
  const [filter, setFilter] = useState<(typeof categories)[number] | 'Wszystkie'>('Wszystkie')
  const visible = filter === 'Wszystkie' ? treatments : treatments.filter(item => item.category === filter)

  return <section className="wrap catalog" aria-label="Katalog zabiegów">
    <div className="filters catalog-filters" role="group" aria-label="Filtruj według kategorii">
      {(['Wszystkie', ...categories] as const).map(category => <button key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <p className="sr-only" role="status">Liczba zabiegów: {visible.length}</p>
    <div className="catalog-grid" key={filter}>{visible.map((treatment, index) => <article className="catalog-card" key={treatment.slug}
      style={{ '--delay': `${Math.min(index, 5) * 40}ms` } as React.CSSProperties}>
      <Link href={'/zabiegi/' + treatment.slug} className="catalog-image" aria-label={`Szczegóły zabiegu: ${treatment.name}`}>
        <Photo name={treatment.image} alt={treatment.alt} sizes="(max-width: 550px) 90vw, (max-width: 1000px) 44vw, 36vw" />
        <span className="catalog-arrow"><ArrowUpRight size={21} aria-hidden="true" /></span>
      </Link>
      <div className="catalog-content">
        <p className="kicker">{treatment.category}</p>
        <h2><Link href={'/zabiegi/' + treatment.slug}>{treatment.name}</Link></h2>
        <p>{treatment.description}</p>
        <div className="catalog-meta">
          <div><strong>{treatment.price} zł</strong><span>{treatment.duration} min</span></div>
          <ButtonLink href={`/rezerwacja?zabieg=${treatment.slug}`} variant="outline">Rezerwuj</ButtonLink>
        </div>
      </div>
    </article>)}</div>
  </section>
}
