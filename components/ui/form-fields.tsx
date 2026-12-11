import Link from 'next/link'

export type ContactDetails = { name: string; email: string; phone: string; consent: boolean }
export type FieldErrors = Partial<Record<keyof ContactDetails | 'message', string>>
export const emptyContact: ContactDetails = { name: '', email: '', phone: '', consent: false }

export function validateContact(details: ContactDetails, requirePhone = false): FieldErrors {
  const errors: FieldErrors = {}
  if (details.name.trim().length < 2) errors.name = 'Podaj imię (co najmniej 2 znaki).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) errors.email = 'Podaj poprawny adres e-mail.'
  if (requirePhone || details.phone.trim()) {
    if (!/^\+?[\d\s()-]+$/.test(details.phone.trim()) || !/^\d{7,15}$/.test(details.phone.replace(/\D/g, ''))) errors.phone = 'Podaj poprawny numer telefonu.'
  }
  if (!details.consent) errors.consent = 'Zaznacz zgodę, aby kontynuować symulację.'
  return errors
}

export function ContactFields({ id, details, onChange, errors, requirePhone = false, children }: {
  id: string; details: ContactDetails; onChange: (value: ContactDetails) => void; errors: FieldErrors; requirePhone?: boolean; children?: React.ReactNode
}) {
  const fields = [
    { name: 'name', label: 'Imię', type: 'text', autoComplete: 'given-name', maxLength: 80, required: true },
    { name: 'email', label: 'Adres e-mail', type: 'email', autoComplete: 'email', maxLength: 254, required: true },
    { name: 'phone', label: requirePhone ? 'Numer telefonu' : 'Numer telefonu (opcjonalnie)', type: 'tel', autoComplete: 'tel', maxLength: 28, required: requirePhone },
  ] as const
  return <div className="form-fields">
    {fields.map(field => {
      const fieldId = id + '-' + field.name
      const error = errors[field.name]
      return <div className="field" key={field.name}>
        <label htmlFor={fieldId}>{field.label}</label>
        <input id={fieldId} name={field.name} type={field.type} autoComplete={field.autoComplete} maxLength={field.maxLength}
          value={details[field.name]} required={field.required} aria-invalid={Boolean(error)} aria-describedby={error ? fieldId + '-error' : undefined}
          onChange={event => onChange({ ...details, [field.name]: event.target.value })} />
        {error && <span className="error" id={fieldId + '-error'}>{error}</span>}
      </div>
    })}
    {children}
    <div><label className="consent"><input type="checkbox" name="consent" required checked={details.consent} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? id + '-consent-error' : undefined} onChange={event => onChange({ ...details, consent: event.target.checked })} /><span>Wyrażam zgodę na użycie wpisanych danych w ramach symulacji.</span></label>
      <Link href="/polityka-prywatnosci" className="inline-link" target="_blank">Polityka prywatności <span className="sr-only">(nowa karta)</span></Link>
      {errors.consent && <p className="error" id={id + '-consent-error'}>{errors.consent}</p>}
    </div>
  </div>
}

export function focusInvalid(form: HTMLFormElement, errors: FieldErrors) {
  const first = Object.keys(errors)[0]
  if (!first) return
  requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus())
}

