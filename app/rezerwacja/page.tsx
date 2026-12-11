import { Booking } from '@/components/booking/booking'
import { PageIntro } from '@/components/ui/editorial'
import { treatments } from '@/data/treatments'
import { pageMetadata } from '@/lib/seo'

export const metadata = { ...pageMetadata('Rezerwacja wizyty', 'Wypróbuj rezerwację wizyty w ÉLORA. Wybierz zabieg, specjalistkę oraz termin w demonstracyjnym kalendarzu.', '/rezerwacja'), robots: { index: false, follow: false } }

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ zabieg?: string | string[] }> }) {
  const { zabieg } = await searchParams
  const initial = treatments.find(item => item.slug === zabieg)?.slug ?? ''
  return <><PageIntro label="REZERWACJA" title="Czas dla Ciebie.">Wybierz pielęgnację i termin. Rezerwacja przebiega w pięciu krótkich krokach.</PageIntro><Booking key={initial} initialTreatment={initial} /></>
}

