import { specialists, values } from '@/data/content'
import { ButtonLink, Photo, TextLink } from '@/components/ui/editorial'
import { EloraMark } from '@/components/layout/mark'

export function Experience() {
  return <section className="sensorial section">
    <div className="wrap">
      <div className="sensorial-heading" data-reveal><div><p className="kicker"><i /> DOŚWIADCZENIE ÉLORA</p><h2>Pielęgnacja.<br /><em>Własne tempo.</em></h2></div>
        <div><p>Chłód serum, spokojny dotyk, prywatność gabinetu. Dajemy Ci przestrzeń na pytania i dobieramy tempo wizyty do Ciebie.</p><TextLink href="/o-nas">Zajrzyj do studia</TextLink></div>
      </div>
      <div className="sensorial-grid">
        <figure data-reveal className="sensorial-portrait"><Photo name="purplePortrait" sizes="(max-width: 650px) 85vw, 42vw" /><figcaption>Światło</figcaption></figure>
        <figure data-reveal className="sensorial-serum"><Photo name="serum" sizes="(max-width: 650px) 45vw, 28vw" /><figcaption>Serum</figcaption></figure>
        <figure data-reveal className="sensorial-liquid"><Photo name="liquid" sizes="(max-width: 650px) 43vw, 25vw" /><figcaption>Tekstura</figcaption></figure>
      </div>
    </div>
  </section>
}

export function Values() {
  return <section className="values section" data-surface="dark">
    <div className="wrap value-layout">
      <div className="section-title" data-reveal><p className="kicker"><i /> JAK PRACUJEMY</p><h2>Uważność<br />w <em>praktyce.</em></h2><EloraMark className="values-mark" /></div>
      <ul className="values-list">{values.map(([title, copy]) => <li key={title} data-reveal><h3>{title}</h3><p>{copy}</p></li>)}</ul>
    </div>
  </section>
}

export function Team() {
  return <section className="wrap section team">
    <div className="team-intro" data-reveal><p className="kicker"><i /> ZESPÓŁ</p><h2>Spotkajmy się.</h2><p>Dwa spojrzenia na pielęgnację, wspólne podejście do pracy ze skórą.</p><p className="muted small">Fikcyjne profile. Portrety ilustracyjne.</p></div>
    <div className="team-grid">{specialists.map(person => <article key={person.id} data-reveal>
      <Photo name={person.image} sizes="(max-width: 550px) 40vw, (max-width: 950px) 38vw, 25vw" />
      <div><p className="kicker">{person.role}</p><h3>{person.name}</h3><p>{person.description}</p></div>
    </article>)}</div>
  </section>
}

export function FinalCTA() {
  return <section className="final-cta">
    <Photo name="gloss" sizes="(max-width: 650px) 100vw, 57vw" />
    <div className="final-copy" data-reveal>
      <p className="kicker"><i /> REZERWACJA ÉLORA</p>
      <h2>Znajdź chwilę <em>dla siebie.</em></h2>
      <p>Pierwszy krok do świadomej pielęgnacji zaczyna się od spotkania.</p>
      <ButtonLink href="/rezerwacja">Zarezerwuj swoją wizytę</ButtonLink>
    </div>
  </section>
}
