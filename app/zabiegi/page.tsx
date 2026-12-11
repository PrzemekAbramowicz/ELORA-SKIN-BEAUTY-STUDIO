import { Catalog } from '@/components/sections/catalog'
import { PageIntro } from '@/components/ui/editorial'
import { FinalCTA } from '@/components/sections/studio'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('Zabiegi', 'Poznaj katalog zabiegów ÉLORA. Kosmetologia twarzy, pielęgnacja regeneracyjna, masaż Kobido oraz stylizacja brwi i rzęs.', '/zabiegi')

export default function TreatmentsPage() {
  return <><PageIntro label="ZABIEGI ÉLORA" title="Pielęgnacja. Po Twojemu.">Wybierz zabieg lub zacznij od konsultacji, jeśli wolisz najpierw porozmawiać o swojej skórze.</PageIntro><Catalog /><FinalCTA /></>
}

