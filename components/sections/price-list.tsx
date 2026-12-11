'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { categories, treatments } from '@/data/treatments'

const filters = ['Wszystkie', ...categories] as const

export function PriceList() {
  const [selected, setSelected] = useState<(typeof filters)[number]>('Wszystkie')
  const shown = selected === 'Wszystkie' ? categories : [selected]

  return <section className="wrap prices" aria-label="Menu zabiegowe">
    <div className="price-shell">
      <aside className="price-index">
        <h2 className="kicker" id="price-categories">Kategorie</h2>
        <div className="filters" role="group" aria-labelledby="price-categories">
          {filters.map(category => <button key={category} aria-pressed={selected === category} onClick={() => setSelected(category)}>{category}</button>)}
        </div>
      </aside>
      <div className="price-content" key={selected}>
        {shown.map(category => <section key={category} className="price-group">
          <h2>{category}</h2>
          <ul>{treatments.filter(item => item.category === category).map(item => <li key={item.slug}>
            <Link href={'/zabiegi/' + item.slug} className="price-name">{item.name}</Link>
            <span className="price-duration">{item.duration} min</span>
            <strong>{item.price} zł</strong>
            <Link className="price-book" href={'/rezerwacja?zabieg=' + item.slug} aria-label={'Umów zabieg: ' + item.name}><span>Umów</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
          </li>)}</ul>
        </section>)}
      </div>
    </div>
  </section>
}
