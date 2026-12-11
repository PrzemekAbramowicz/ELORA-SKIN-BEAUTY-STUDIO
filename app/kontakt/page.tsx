import { ContactForm } from '@/components/sections/contact-form'
import { brand } from '@/data/brand'
import { ButtonLink, PageIntro, Photo } from '@/components/ui/editorial'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('Kontakt', 'Godziny, lokalizacja demonstracyjna i pokazowy formularz kontaktowy studia ÉLORA w Warszawie.', '/kontakt')

export default function Contact() {
  return <>
    <PageIntro label="KONTAKT" title="Porozmawiajmy.">Masz pytania o zabieg lub pierwszą wizytę? Tutaj możesz wypróbować kontakt ze studiem ÉLORA.</PageIntro>
    <div className="wrap section contact-layout">
      <section><h2>Odwiedź studio.</h2><dl className="contact-details">
        <div><dt>Lokalizacja</dt><dd>{brand.city}, Polska<br /><small>Lokalizacja demonstracyjna</small></dd></div>
        <div><dt>Godziny otwarcia</dt><dd>{brand.hours[0]}<br />{brand.hours[1]}</dd></div>
        <div><dt>E-mail</dt><dd>{brand.email}<br /><small>Adres demonstracyjny</small></dd></div>
      </dl><ButtonLink href="/rezerwacja">Umów wizytę</ButtonLink><Photo name="studioDetail" sizes="(max-width: 700px) 90vw, 35vw" /></section>
      <ContactForm />
    </div>
  </>
}

