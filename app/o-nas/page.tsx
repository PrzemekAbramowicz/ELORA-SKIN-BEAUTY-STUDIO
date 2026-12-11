import { ButtonLink, Photo } from '@/components/ui/editorial'
import { Team, Values } from '@/components/sections/studio'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('O studio', 'Poznaj filozofię ÉLORA, wnętrze butiku, demonstracyjny zespół i przebieg pierwszej wizyty.', '/o-nas')

export default function About() {
  return <>
    <section className="about-feature" data-surface="dark">
      <Photo name="purplePortrait" priority className="about-cover" sizes="(max-width: 780px) 100vw, 65vw" />
      <div className="wrap about-feature-copy">
        <p className="kicker"><i /> STUDIO ÉLORA</p><h1>Twoja skóra.<br /><em>Twój rytm.</em></h1>
        <p>W ÉLORA rozmawiamy o potrzebach Twojej skóry i wspólnie dobieramy pielęgnację, która pasuje do Twojej codzienności.</p>
        <ButtonLink href="/zabiegi" variant="light">Odkryj zabiegi</ButtonLink>
      </div>
    </section>
    <section className="wrap section studio-story">
      <div className="studio-story-text" data-reveal><h2>Chwila tylko<br />dla <em>Ciebie.</em></h2><p>Konsultacja ma swój czas, a gabinet zapewnia prywatność. W trakcie wizyty wyjaśniamy kolejne kroki i dopasowujemy przebieg do Twojego komfortu.</p></div>
      <div className="studio-triptych">
        <Photo name="studio" sizes="(max-width: 780px) 90vw, 42vw" />
        <Photo name="room" sizes="(max-width: 780px) 44vw, 25vw" />
        <Photo name="studioDetail" sizes="(max-width: 780px) 44vw, 28vw" />
      </div>
    </section>
    <Values /><Team />
    <section className="first-visit">
      <div className="wrap">
        <div data-reveal><p className="kicker"><i /> PIERWSZA WIZYTA</p><h2>Zaczynamy<br />od rozmowy.</h2></div>
        <ol className="steps-list"><li>Opowiadasz o swojej skórze i codziennej pielęgnacji.</li><li>Oceniamy kondycję skóry i wspólnie ustalamy plan wizyty.</li><li>Po spotkaniu otrzymujesz wskazówki do codziennej pielęgnacji.</li></ol>
        <ButtonLink href="/rezerwacja?zabieg=konsultacja-kosmetologiczna">Umów konsultację</ButtonLink>
      </div>
    </section>
  </>
}
