import { ButtonLink, PageIntro } from '@/components/ui/editorial'

export default function NotFound() {
  return <><PageIntro label="404" title="Nie znaleźliśmy tej strony.">Wróć na stronę główną, aby ponownie wybrać interesującą Cię sekcję.</PageIntro><div className="wrap section-action"><ButtonLink href="/">Strona główna</ButtonLink></div></>
}

