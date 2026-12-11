'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { specialists } from '@/data/content'
import { treatments } from '@/data/treatments'
import { asDate, dayLabel, getDemoSlots } from '@/lib/availability'
import { ContactFields, emptyContact, focusInvalid, validateContact, type FieldErrors } from '@/components/ui/form-fields'
import { Calendar } from './calendar'
import { EloraMark } from '@/components/layout/mark'

const stepLabels = ['Zabieg', 'Specjalistka', 'Termin', 'Dane', 'Podsumowanie']
const titles = ['Wybierz zabieg', 'Wybierz specjalistkę', 'Wybierz termin', 'Podaj dane kontaktowe', 'Sprawdź rezerwację']
const staff = [{ id: 'any', name: 'Dowolna dostępna osoba', role: 'Najbliższe dostępne terminy' }, ...specialists]

export function Booking({ initialTreatment }: { initialTreatment: string }) {
  const [step, setStep] = useState(0)
  const [slug, setSlug] = useState(initialTreatment)
  const [specialist, setSpecialist] = useState('any')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [details, setDetails] = useState(emptyContact)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [notice, setNotice] = useState('')
  const [done, setDone] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const initial = useRef(true)
  const treatment = treatments.find(item => item.slug === slug)
  const person = staff.find(item => item.id === specialist)?.name

  useEffect(() => {
    if (initial.current) { initial.current = false; return }
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'nearest' })
  }, [step, done])

  function navigate(next: number) {
    setNotice('')
    setStep(next)
  }

  return <div className="wrap booking-wrap">
    <p className="booking-demo" id="booking-demo">Tryb demonstracyjny. Wybór terminu jest symulacją. Użyj przykładowych danych kontaktowych.</p>
    {!done && <ol className="booking-progress" aria-label={`Krok ${step + 1} z 5`}>
      {stepLabels.map((label, index) => <li key={label} aria-current={index === step ? 'step' : undefined} className={index <= step ? 'reached' : ''}><span aria-hidden="true">0{index + 1}</span><span>{label}</span></li>)}
    </ol>}
    {done ? <section className="booking-panel booking-success" role="status">
      <Check size={30} aria-hidden="true" /><h2 ref={heading} tabIndex={-1}>Symulacja zakończona.</h2><p>{treatment?.name} · {dayLabel.format(asDate(date))}, {time}</p><p>Dane kontaktowe zostały wyczyszczone. Wybrany termin był przykładowy.</p><Link className="button outline" href="/zabiegi">Wróć do zabiegów <ArrowRight size={16} /></Link>
    </section> :
      <div className="booking-workspace"><form className="booking-panel" noValidate aria-describedby="booking-demo" onSubmit={event => {
        event.preventDefault()
        if (step === 0 && !treatment) { setNotice('Wybierz zabieg, aby przejść dalej.'); return }
        if ((step === 2 || step === 4) && (!treatment || !getDemoSlots(date, treatment.duration, specialist).includes(time))) {
          setStep(2); setNotice('Wybierz dostępną datę i godzinę.'); return
        }
        if (step === 3) {
          const nextErrors = validateContact(details, true)
          setErrors(nextErrors)
          if (Object.keys(nextErrors).length) { focusInvalid(event.currentTarget, nextErrors); return }
        }
        if (step === 4) { setDetails(emptyContact); setDone(true); return }
        navigate(step + 1)
      }}>
        <div className="booking-step" key={step}>
          <div className="booking-heading"><p className="kicker ruled">Krok 0{step + 1} / 05</p><h2 ref={heading} tabIndex={-1}>{titles[step]}</h2></div>
          {step === 0 && <fieldset className="choices"><legend className="sr-only">Zabieg</legend>{treatments.map(item => <label key={item.slug}>
            <input type="radio" name="treatment" value={item.slug} checked={slug === item.slug} onChange={() => { setSlug(item.slug); setTime(''); setNotice('') }} />
            <span>{item.name}</span><small>{item.duration} min · {item.price} zł</small>
          </label>)}</fieldset>}
          {step === 1 && <fieldset className="choices"><legend className="sr-only">Specjalistka</legend>{staff.map(item => <label key={item.id}>
            <input type="radio" name="specialist" value={item.id} checked={specialist === item.id} onChange={() => { setSpecialist(item.id); setTime('') }} />
            <span>{item.name}</span><small>{item.role}</small>
          </label>)}</fieldset>}
          {step === 2 && treatment && <Calendar date={date} time={time} duration={treatment.duration} specialist={specialist}
            onDate={key => { setDate(key); setTime(''); setNotice('') }} onTime={slot => { setTime(slot); setNotice('') }} />}
          {step === 3 && <ContactFields id="booking" details={details} onChange={setDetails} errors={errors} requirePhone />}
          {step === 4 && treatment && <dl className="booking-summary">
            <div><dt>Zabieg</dt><dd>{treatment.name}</dd></div><div><dt>Specjalistka</dt><dd>{person}</dd></div>
            <div><dt>Termin</dt><dd>{dayLabel.format(asDate(date))}, {time}</dd></div>
            <div><dt>Czas i cena</dt><dd>{treatment.duration} min · {treatment.price} zł</dd></div>
            <div><dt>Dane kontaktowe</dt><dd>{details.name}<br />{details.email}<br />{details.phone}</dd></div>
          </dl>}
        </div>
        {notice && <p className="error" role="alert">{notice}</p>}
        <div className="booking-actions">
          {step > 0 && <button className="button outline" type="button" onClick={() => navigate(step - 1)}><ArrowLeft size={16} aria-hidden="true" /> Wstecz</button>}
          <button className="button" type="submit">{step === 4 ? 'Potwierdź demo' : 'Dalej'} <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </form><aside className="booking-glance" aria-label="Wybrana usługa" data-surface="dark">
        <EloraMark />
        <p className="kicker"><i /> TWOJA WIZYTA</p>
        <div aria-live="polite">
          {treatment ? <div className="booking-total" key={treatment.slug}>
            <p>{treatment.name}</p>
            <strong>{treatment.price} zł</strong>
            <span>{treatment.duration} min</span>
          </div> : <p className="booking-empty">Wybierz zabieg, aby zobaczyć jego cenę i czas trwania.</p>}
        </div>
      </aside></div>}
  </div>
}

