export const WORKING_WEEKDAYS = [1, 2, 3, 4, 5, 6] as const

export const AVAILABILITY_CONFIG = {
  openHour: 9,
  closeHour: 19,
  slotStepMinutes: 30,
  maxDaysAhead: 60,
  pendingTtlSeconds: 30 * 60,
} as const

export function parseDateOnly(date: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function isWorkingDay(date: string): boolean {
  const day = parseDateOnly(date).getDay()
  return (WORKING_WEEKDAYS as readonly number[]).includes(day)
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

function minutesToTime(total: number): string {
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function generateDaySlots(date: string): string[] {
  if (!isWorkingDay(date)) return []
  const { openHour, closeHour, slotStepMinutes } = AVAILABILITY_CONFIG
  const start = openHour * 60
  const end = closeHour * 60
  const slots: string[] = []
  for (let t = start; t < end; t += slotStepMinutes) {
    slots.push(minutesToTime(t))
  }
  return slots
}

export function isSlotValid(
  date: string,
  time: string,
  durationMinutes: number,
): boolean {
  if (!isWorkingDay(date)) return false
  const start = timeToMinutes(time)
  const end = start + durationMinutes
  const close = AVAILABILITY_CONFIG.closeHour * 60
  const open = AVAILABILITY_CONFIG.openHour * 60
  return start >= open && end <= close
}

export function getValidSlotsForDuration(
  date: string,
  durationMinutes: number,
): string[] {
  return generateDaySlots(date).filter((time) =>
    isSlotValid(date, time, durationMinutes),
  )
}

export function formatDateOnly(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getTodayDateString(): string {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return formatDateOnly(today)
}

export function isToday(date: string): boolean {
  return date === getTodayDateString()
}

/** Remove slot start times that are already in the past (local time). */
export function filterPastSlots(date: string, slots: string[]): string[] {
  if (!isToday(date)) return slots
  const now = new Date()
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  return slots.filter((time) => timeToMinutes(time) > nowMinutes)
}

export function getSelectableDates(): string[] {
  const dates: string[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = 0; i < AVAILABILITY_CONFIG.maxDaysAhead; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    const iso = formatDateOnly(d)
    if (isWorkingDay(iso)) dates.push(iso)
  }
  return dates
}

export function slotKey(date: string, time: string): string {
  return `${date}T${time}`
}

/** Returns all slot keys blocked by a booking starting at date/time with given duration. */
export function getBlockedSlotKeys(
  date: string,
  time: string,
  durationMinutes: number,
): string[] {
  const startMin = timeToMinutes(time)
  const endMin = startMin + durationMinutes
  const step = AVAILABILITY_CONFIG.slotStepMinutes
  const keys: string[] = []
  for (let t = startMin; t < endMin; t += step) {
    keys.push(slotKey(date, minutesToTime(t)))
  }
  return keys
}
