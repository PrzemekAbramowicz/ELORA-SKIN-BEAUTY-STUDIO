'use client'

import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { ContactFields, emptyContact, focusInvalid, validateContact, type FieldErrors } from '@/components/ui/form-fields'

export function ContactForm() {
  const [details, setDetails] = useState(emptyContact)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState(false)

  return <div className="contact-form">
    <h2>Napisz do nas.</h2><p className="muted small" id="contact-demo">Formularz demonstracyjny. Użyj danych przykładowych. Wiadomość pozostaje w przeglądarce do końca symulacji.</p>
    {sent ? <div className="form-success" role="status"><Check aria-hidden="true" /><p>Symulacja zakończona. Dane formularza zostały wyczyszczone.</p><button className="button outline" onClick={() => setSent(false)}>Wypełnij ponownie</button></div> :
      <form noValidate aria-describedby="contact-demo" onSubmit={event => {
        event.preventDefault()
        const nextErrors = validateContact(details)
        if (message.trim().length < 10) nextErrors.message = 'Wpisz wiadomość (co najmniej 10 znaków).'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length) { focusInvalid(event.currentTarget, nextErrors); return }
        setDetails(emptyContact); setMessage(''); setSent(true)
      }}>
        <ContactFields id="contact" details={details} onChange={setDetails} errors={errors}>
          <div className="field"><label htmlFor="contact-message">Wiadomość</label>
            <textarea id="contact-message" name="message" rows={5} required maxLength={2500} value={message} onChange={event => setMessage(event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} />
            {errors.message && <span className="error" id="contact-message-error">{errors.message}</span>}
          </div>
        </ContactFields>
        <button className="button" type="submit">Wyślij w trybie demo <ArrowUpRight size={17} aria-hidden="true" /></button>
      </form>}
  </div>
}

