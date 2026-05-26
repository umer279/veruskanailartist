import { randomUUID } from 'node:crypto'
import {
  AVAILABILITY_CONFIG,
  filterPastSlots,
  getBlockedSlotKeys,
  getValidSlotsForDuration,
  isSlotValid,
  slotKey,
} from '../../shared/availability.js'
import type { BookingRecord, BookingStatus, CreateBookingInput } from '../../shared/booking-types.js'
import { getServiceRecord } from '../../shared/services.js'
import { kvDel, kvGet, kvKeys, kvSet } from './redis.js'

const BOOKING_PREFIX = 'booking:'
const SLOT_PREFIX = 'slot:'

function bookingKey(id: string) {
  return `${BOOKING_PREFIX}${id}`
}

function slotOccupancyKey(slot: string) {
  return `${SLOT_PREFIX}${slot}`
}

export async function getBooking(id: string): Promise<BookingRecord | null> {
  const raw = await kvGet(bookingKey(id))
  if (!raw) return null
  return JSON.parse(raw) as BookingRecord
}

async function isSlotBlocked(
  date: string,
  time: string,
  durationMinutes: number,
  excludeBookingId?: string,
): Promise<boolean> {
  const keys = getBlockedSlotKeys(date, time, durationMinutes)
  for (const key of keys) {
    const occupant = await kvGet(slotOccupancyKey(key))
    if (occupant && occupant !== excludeBookingId) {
      const booking = await getBooking(occupant)
      if (booking && booking.status !== 'cancelled') return true
    }
  }
  return false
}

export async function getAvailableSlots(
  date: string,
  durationMinutes: number,
): Promise<string[]> {
  const candidates = getValidSlotsForDuration(date, durationMinutes)
  const available: string[] = []
  for (const time of candidates) {
    const blocked = await isSlotBlocked(date, time, durationMinutes)
    if (!blocked) available.push(time)
  }
  return filterPastSlots(date, available)
}

async function occupySlots(booking: BookingRecord): Promise<void> {
  const keys = getBlockedSlotKeys(booking.date, booking.time, booking.durationMinutes)
  const ttl =
    booking.status === 'pending' ? AVAILABILITY_CONFIG.pendingTtlSeconds : undefined
  for (const key of keys) {
    if (ttl) await kvSet(slotOccupancyKey(key), booking.id, { ex: ttl })
    else await kvSet(slotOccupancyKey(key), booking.id)
  }
}

async function releaseSlots(booking: BookingRecord): Promise<void> {
  const keys = getBlockedSlotKeys(booking.date, booking.time, booking.durationMinutes)
  for (const key of keys) {
    const occupant = await kvGet(slotOccupancyKey(key))
    if (occupant === booking.id) await kvDel(slotOccupancyKey(key))
  }
}

export function buildBookingRecord(
  input: CreateBookingInput,
  status: BookingStatus,
): BookingRecord {
  const service = getServiceRecord(input.serviceId)
  if (!service) throw new Error('SERVICE_NOT_FOUND')

  return {
    id: randomUUID(),
    serviceId: service.id,
    serviceName: service.name,
    date: input.date,
    time: input.time,
    durationMinutes: service.durationMinutes,
    priceCents: service.priceCents,
    customer: input.customer,
    notes: input.notes,
    status,
    createdAt: new Date().toISOString(),
  }
}

export async function createBooking(
  input: CreateBookingInput,
  status: BookingStatus,
): Promise<BookingRecord> {
  const service = getServiceRecord(input.serviceId)
  if (!service) throw new Error('SERVICE_NOT_FOUND')
  if (!isSlotValid(input.date, input.time, service.durationMinutes)) {
    throw new Error('INVALID_SLOT')
  }
  const [allowedTime] = filterPastSlots(input.date, [input.time])
  if (!allowedTime) {
    throw new Error('INVALID_SLOT')
  }
  const blocked = await isSlotBlocked(
    input.date,
    input.time,
    service.durationMinutes,
  )
  if (blocked) throw new Error('SLOT_UNAVAILABLE')

  const booking = buildBookingRecord(input, status)
  await kvSet(
    bookingKey(booking.id),
    JSON.stringify(booking),
    status === 'pending' ? { ex: 60 * 60 } : undefined,
  )
  await occupySlots(booking)
  return booking
}

export async function confirmBooking(
  bookingId: string,
  stripeSessionId?: string,
): Promise<BookingRecord | null> {
  const booking = await getBooking(bookingId)
  if (!booking) return null
  if (booking.status === 'confirmed') return booking

  await releaseSlots(booking)
  booking.status = 'confirmed'
  if (stripeSessionId) booking.stripeSessionId = stripeSessionId
  await kvSet(bookingKey(booking.id), JSON.stringify(booking))
  await occupySlots(booking)
  return booking
}

export async function cancelBooking(bookingId: string): Promise<BookingRecord | null> {
  const booking = await getBooking(bookingId)
  if (!booking) return null
  booking.status = 'cancelled'
  await kvSet(bookingKey(booking.id), JSON.stringify(booking))
  await releaseSlots(booking)
  return booking
}

export async function updateBookingStripeSession(
  bookingId: string,
  stripeSessionId: string,
): Promise<BookingRecord | null> {
  const booking = await getBooking(bookingId)
  if (!booking) return null
  booking.stripeSessionId = stripeSessionId
  await kvSet(bookingKey(booking.id), JSON.stringify(booking))
  return booking
}

export async function findBookingByStripeSession(
  sessionId: string,
): Promise<BookingRecord | null> {
  const keys = await kvKeys(`${BOOKING_PREFIX}*`)
  for (const key of keys) {
    const raw = await kvGet(key)
    if (!raw) continue
    const b = JSON.parse(raw) as BookingRecord
    if (b.stripeSessionId === sessionId) return b
  }
  return null
}

export { slotKey }
