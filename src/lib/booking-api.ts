import {
  filterPastSlots,
  getValidSlotsForDuration,
} from '../../shared/availability'
import type { BookingRecord } from '../../shared/booking-types'

export type CustomerInput = {
  name: string
  email: string
  phone: string
}

export type BookingPayload = {
  serviceId: string
  date: string
  time: string
  customer: CustomerInput
  notes?: string
}

async function parseJson<T>(res: Response): Promise<T> {
  const data = (await res.json()) as T & { error?: string }
  if (!res.ok) {
    throw new Error(data.error ?? `Request failed (${res.status})`)
  }
  return data
}

export async function fetchAvailability(
  date: string,
  durationMinutes: number,
): Promise<string[]> {
  const params = new URLSearchParams({
    date,
    durationMinutes: String(durationMinutes),
  })

  try {
    const res = await fetch(`/api/availability?${params}`)
    const data = await parseJson<{ slots: string[] }>(res)
    return data.slots
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(
        '[booking] API non raggiungibile, uso orari locali. Avvia: npm run dev (include API su :3000)',
        err,
      )
      const slots = getValidSlotsForDuration(date, durationMinutes)
      return filterPastSlots(date, slots)
    }
    throw err
  }
}

export async function createBooking(
  payload: BookingPayload,
): Promise<BookingRecord> {
  const res = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await parseJson<{ booking: BookingRecord }>(res)
  return data.booking
}

export async function createCheckout(
  payload: BookingPayload,
): Promise<{ checkoutUrl: string; bookingId: string }> {
  const res = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseJson<{ checkoutUrl: string; bookingId: string }>(res)
}

export async function fetchBooking(id: string): Promise<BookingRecord> {
  const res = await fetch(`/api/bookings?id=${encodeURIComponent(id)}`)
  const data = await parseJson<{ booking: BookingRecord }>(res)
  return data.booking
}
