import { PageIntro } from '@/components/ui/editorial'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('Polityka prywatności', 'Informacja o danych i działaniu formularzy w projekcie demonstracyjnym ÉLORA.', '/polityka-prywatnosci')

export default function Privacy() {
  return <><PageIntro label="INFORMACJA O PRYWATNOŚCI" title="Polityka prywatności.">ÉLORA to fikcyjne studio stworzone na potrzeby projektu portfolio. W formularzach używaj przykładowych danych.</PageIntro>
    <article className="wrap prose section">
      <h2>Formularze demonstracyjne</h2><p>Dane wpisane w formularzu kontaktowym i w rezerwacji są przechowywane w pamięci bieżącego widoku. Symulacja przetwarza je lokalnie w przeglądarce. Potwierdzenie lub opuszczenie formularza czyści dane wprowadzone do aplikacji.</p>
      <h2>Działanie strony</h2><p>Projekt korzysta z lokalnych zdjęć i fontów. W kodzie witryny nie ma narzędzi analitycznych ani reklamowych. Operator środowiska, na którym działa strona, może zapisywać techniczne informacje o żądaniach zgodnie z własnymi zasadami.</p>
      <h2>Przykładowe dane studia</h2><p>Adres kontaktowy w domenie .example, godziny, lokalizacja w Warszawie, nazwiska i opinie służą wyłącznie ilustracji projektu. Witryna prezentuje przykładową ofertę i dostępność.</p>
    </article>
  </>
}

