const dateFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit',
})
const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
})
export const dayLabel = new Intl.DateTimeFormat('pl-PL', {
  timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
})
export const monthLabel = new Intl.DateTimeFormat('pl-PL', { timeZone: 'UTC', month: 'long', year: 'numeric' })

export function dateKey(date: Date) {
  return date.toISOString().slice(0, 10)
}

export function asDate(key: string) {
  return new Date(key + 'T12:00:00Z')
}

export function bookingWindow(now = new Date()) {
  const today = dateFormatter.format(now)
  const end = asDate(today)
  end.setUTCDate(end.getUTCDate() + 60)
  return { today, end: dateKey(end) }
}

// Replace this boundary with a server-backed availability query when connecting a live calendar.
export function getDemoSlots(date: string, duration: number, specialist: string, now = new Date()) {
  const { today, end } = bookingWindow(now)
  if (date < today || date > end) return []
  const day = asDate(date).getUTCDay()
  if (day < 2 || Number.isNaN(day)) return []
  const close = day === 6 ? 16 : 19
  const schedules: Record<string, number[]> = {
    julia: [10, 12, 14, 16, 17],
    marta: [10, 11, 13, 15, 17],
    any: [10, 11, 12, 13, 14, 15, 16, 17],
  }
  const candidates = schedules[specialist] ?? []
  const currentTime = timeFormatter.format(now)
  return candidates.filter(hour => hour * 60 + duration <= close * 60)
    .map(hour => String(hour).padStart(2, '0') + ':00')
    .filter(time => date !== today || time > currentTime)
}

