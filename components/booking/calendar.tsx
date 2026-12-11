'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { asDate, bookingWindow, dateKey, dayLabel, getDemoSlots, monthLabel } from '@/lib/availability'

const weekdays = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd']

export function Calendar({ date, time, duration, specialist, onDate, onTime }: {
  date: string; time: string; duration: number; specialist: string; onDate: (date: string) => void; onTime: (time: string) => void
}) {
  const { today, end } = bookingWindow()
  const [month, setMonth] = useState((date || today).slice(0, 7))
  const first = asDate(month + '-01')
  const move = (offset: number) => {
    const next = asDate(month + '-01')
    next.setUTCMonth(next.getUTCMonth() + offset)
    setMonth(dateKey(next).slice(0, 7))
  }
  const last = asDate(month + '-01')
  last.setUTCMonth(last.getUTCMonth() + 1, 0)
  const slots = date ? getDemoSlots(date, duration, specialist) : []
  return <div className="calendar-layout">
    <div className="calendar">
      <div className="calendar-head">
        <button type="button" className="icon-button" disabled={month <= today.slice(0, 7)} onClick={() => move(-1)} aria-label="Poprzedni miesiąc"><ChevronLeft size={17} /></button>
        <span aria-live="polite">{monthLabel.format(first)}</span>
        <button type="button" className="icon-button" disabled={month >= end.slice(0, 7)} onClick={() => move(1)} aria-label="Następny miesiąc"><ChevronRight size={17} /></button>
      </div>
      <div className="calendar-days">
        {weekdays.map(day => <span key={day} className="weekday">{day}</span>)}
        {Array.from({ length: (first.getUTCDay() + 6) % 7 }, (_, index) => <span key={'blank' + index} />)}
        {Array.from({ length: last.getUTCDate() }, (_, index) => {
          const key = month + '-' + String(index + 1).padStart(2, '0')
          return <button type="button" key={key} disabled={!getDemoSlots(key, duration, specialist).length} aria-label={dayLabel.format(asDate(key))} aria-pressed={key === date} aria-current={key === today ? 'date' : undefined} onClick={() => onDate(key)}>{index + 1}</button>
        })}
      </div>
    </div>
    <div className="slot-panel">
      <h3>Dostępne godziny</h3>
      {!date && <p>Wybierz dzień w kalendarzu.</p>}
      {date && <p>{dayLabel.format(asDate(date))}</p>}
      {date && !slots.length && <p>Wybierz inny dzień.</p>}
      <div className="slots" role="group" aria-label="Dostępne godziny">
        {slots.map(slot => <button type="button" key={slot} aria-pressed={time === slot} onClick={() => onTime(slot)}>{slot}</button>)}
      </div>
    </div>
  </div>
}

