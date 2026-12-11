import { PageIntro } from '@/components/ui/editorial'
import { PriceList } from '@/components/sections/price-list'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('Cennik', 'Menu zabiegowe ÉLORA. Sprawdź ceny i orientacyjne czasy wizyt w demonstracyjnym studiu kosmetologii.', '/cennik')

export default function Prices() {
  return <>
    <PageIntro label="CENNIK" title="Menu zabiegowe.">Porównaj ceny i czas trwania wizyt. Każdy zabieg możesz wybrać bezpośrednio z cennika.</PageIntro>
    <PriceList />
  </>
}
