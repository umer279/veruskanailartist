import { useEffect, useMemo, useState } from 'react'
import {
  getSelectableDates,
  isWorkingDay,
  parseDateOnly,
} from '@/data/availability'

type DatePickerProps = {
  value: string
  onChange: (date: string) => void
  onInvalidDay?: () => void
}

function useIsMobileLayout() {
  const [mobile, setMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 639px)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const handler = (e: MediaQueryListEvent) => setMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return mobile
}

export function DatePicker({ value, onChange, onInvalidDay }: DatePickerProps) {
  const dates = useMemo(() => getSelectableDates(), [])
  const min = dates[0] ?? ''
  const max = dates[dates.length - 1] ?? ''
  const isMobile = useIsMobileLayout()

  const handleNativeChange = (next: string) => {
    if (!next) return
    if (!isWorkingDay(next)) {
      onInvalidDay?.()
      return
    }
    onChange(next)
  }

  if (isMobile) {
    return (
      <div>
        <label htmlFor="booking-date" className="mb-2 block text-sm font-medium">
          Data appuntamento
        </label>
        <input
          id="booking-date"
          type="date"
          value={value}
          min={min}
          max={max}
          onChange={(e) => handleNativeChange(e.target.value)}
          className="w-full min-h-[44px] rounded-xl border border-cream-dark bg-white px-4 py-3 text-base focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold"
        />
        {value && (
          <p className="mt-2 text-sm text-charcoal/60">
            {parseDateOnly(value).toLocaleDateString('it-IT', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        )}
        <p className="mt-2 text-xs text-charcoal/50">
          Aperto dal lunedì al sabato. La domenica il salone è chiuso.
        </p>
      </div>
    )
  }

  return (
    <div className="max-h-[320px] overflow-y-auto rounded-xl border border-cream-dark p-2">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
        {dates.map((date) => {
          const d = parseDateOnly(date)
          const label = d.toLocaleDateString('it-IT', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
          })
          const selected = value === date
          return (
            <button
              key={date}
              type="button"
              onClick={() => onChange(date)}
              className={`min-h-[44px] rounded-xl border px-3 py-3 text-sm transition-colors ${
                selected
                  ? 'border-charcoal bg-charcoal text-cream'
                  : 'border-cream-dark bg-white hover:border-rose-gold'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
