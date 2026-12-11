export const categories = ['Twarz', 'Regeneracja', 'Masaże', 'Brwi i rzęsy', 'Konsultacje'] as const
export type Category = typeof categories[number]

type Treatment = {
  slug: string
  name: string
  category: Category
  price: number
  duration: number
  description: string
  suitable: string
  steps: [string, string, string]
  image: string
  alt: string
}

export const treatments: Treatment[] = [
  {
    slug: 'konsultacja-kosmetologiczna', name: 'Konsultacja kosmetologiczna', category: 'Konsultacje', price: 150, duration: 45,
    description: 'Spokojna rozmowa o potrzebach Twojej skóry, dotychczasowej pielęgnacji i tym, co chciałabyś w niej zmienić.',
    suitable: 'Dla osób, które odwiedzają nas po raz pierwszy lub chcą uporządkować codzienną pielęgnację.',
    steps: ['Rozmowa o Twoich obserwacjach i kosmetykach', 'Ocena stanu skóry', 'Omówienie domowej rutyny i dalszych wizyt'],
    image: 'consultation', alt: 'Rozmowa i ocena skóry przed doborem zabiegu',
  },
  {
    slug: 'rytual-nawilzajacy', name: 'Rytuał nawilżający', category: 'Twarz', price: 280, duration: 60,
    description: 'Łagodne oczyszczanie i kojące tekstury, które pomagają przywrócić komfort skórze spragnionej nawilżenia.',
    suitable: 'Dla cery, której towarzyszy uczucie ściągnięcia lub która potrzebuje łagodnej pielęgnacji.',
    steps: ['Sprawdzenie aktualnych potrzeb skóry', 'Łagodne oczyszczanie i aplikacja maski', 'Domknięcie rytuału kremem dobranym do cery'],
    image: 'hydrating-facial', alt: 'Kosmetolożka nakłada preparat pielęgnacyjny na twarz',
  },
  {
    slug: 'oczyszczanie-wodorowe', name: 'Oczyszczanie wodorowe', category: 'Twarz', price: 320, duration: 75,
    description: 'Wieloetapowe oczyszczanie z użyciem aparatury kosmetologicznej, zakończone pielęgnacją dobraną do skóry.',
    suitable: 'Dla osób szukających zabiegu oczyszczającego. Zastosowanie aparatury omawiamy po obejrzeniu skóry.',
    steps: ['Wywiad i przygotowanie skóry', 'Oczyszczanie odpowiednio dobraną głowicą', 'Aplikacja kosmetyków pielęgnacyjnych'],
    image: 'hydrogen-cleansing', alt: 'Specjalistka prowadzi głowicę kosmetologiczną przy twarzy',
  },
  {
    slug: 'terapia-regeneracyjna', name: 'Terapia regeneracyjna', category: 'Regeneracja', price: 350, duration: 75,
    description: 'Zabieg ukierunkowany na wsparcie bariery skórnej, z kosmetykami dobranymi do aktualnej kondycji cery.',
    suitable: 'Dla cery, która straciła komfort lub potrzebuje spokojnej, odżywczej pielęgnacji.',
    steps: ['Ocena kondycji skóry', 'Delikatne oczyszczanie i kompres pielęgnacyjny', 'Aplikacja odżywczej maski i kremu'],
    image: 'regeneration', alt: 'Dłonie kosmetolożki podczas pielęgnacji twarzy',
  },
  {
    slug: 'masaz-kobido', name: 'Masaż Kobido', category: 'Masaże', price: 250, duration: 60,
    description: 'Manualny masaż twarzy, szyi i dekoltu, w którym głębsza praca przeplata się z powolnymi, kojącymi ruchami.',
    suitable: 'Dla osób, które szukają chwili rozluźnienia i lubią manualną pielęgnację.',
    steps: ['Rozmowa o komforcie i sile nacisku', 'Stopniowe rozluźnienie szyi, dekoltu i twarzy', 'Spokojne zakończenie masażu'],
    image: 'kobido', alt: 'Dłonie kosmetolożki podczas manualnego masażu twarzy',
  },
  {
    slug: 'lifting-i-laminacja-rzes', name: 'Lifting i laminacja rzęs', category: 'Brwi i rzęsy', price: 180, duration: 60,
    description: 'Stylizacja naturalnych rzęs z doborem stopnia podkręcenia do ich długości i kształtu oka.',
    suitable: 'Dla osób, które chcą delikatnie podkreślić naturalne rzęsy.',
    steps: ['Ustalenie oczekiwanego efektu', 'Dobór formy oraz stylizacja rzęs', 'Omówienie pielęgnacji po zabiegu'],
    image: 'lash-lifting', alt: 'Zbliżenie na rzęsy podczas stylizacji',
  },
  {
    slug: 'stylizacja-brwi', name: 'Stylizacja brwi', category: 'Brwi i rzęsy', price: 120, duration: 40,
    description: 'Dopasowanie kształtu i odcienia brwi do rysów twarzy oraz Twoich preferencji.',
    suitable: 'Dla osób szukających naturalnej, subtelnej oprawy oka.',
    steps: ['Ustalenie linii brwi', 'Regulacja i koloryzacja', 'Wskazówki dotyczące codziennej stylizacji'],
    image: 'eyebrow-styling', alt: 'Precyzyjne opracowywanie kształtu brwi',
  },
  {
    slug: 'pielegnacja-skory-wrazliwej', name: 'Pielęgnacja skóry wrażliwej', category: 'Regeneracja', price: 290, duration: 60,
    description: 'Łagodny rytuał na dni, w których skóra potrzebuje mniej bodźców i prostszej pielęgnacji.',
    suitable: 'Dla osób, których skóra łatwo reaguje na zmiany pielęgnacji lub warunki otoczenia.',
    steps: ['Rozmowa o reakcjach skóry', 'Łagodne oczyszczanie i aplikacja maski', 'Dobór prostych kroków na kolejne dni'],
    image: 'sensitive-skin', alt: 'Łagodna pielęgnacja twarzy z użyciem miękkiego kompresu',
  },
  {
    slug: 'rytual-elora-signature', name: 'Rytuał ÉLORA Signature', category: 'Twarz', price: 420, duration: 90,
    description: 'Autorska sekwencja pielęgnacji i masażu twarzy. Każdy etap dopasowujemy do potrzeb skóry w dniu wizyty.',
    suitable: 'Dla osób, które chcą połączyć indywidualnie dobraną pielęgnację z dłuższą chwilą odpoczynku.',
    steps: ['Krótka konsultacja i dobór preparatów', 'Pielęgnacja twarzy i manualny masaż', 'Maska oraz spokojne zakończenie wizyty'],
    image: 'signature-treatment', alt: 'Rytuał pielęgnacyjny twarzy w świetle gabinetu',
  },
]


