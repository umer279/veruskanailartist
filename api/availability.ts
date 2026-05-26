import type { VercelRequest, VercelResponse } from '@vercel/node'
import { isWorkingDay } from '../shared/availability.js'
import { getAvailableSlots } from './lib/bookings.js'
import { handleOptions, setCorsHeaders } from './lib/cors.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (handleOptions(req, res)) return
  setCorsHeaders(req, res)

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const date = req.query.date as string | undefined
  const durationParam = req.query.durationMinutes as string | undefined

  if (!date || !durationParam) {
    return res.status(400).json({ error: 'Missing date or durationMinutes' })
  }

  const durationMinutes = Number(durationParam)
  if (!Number.isFinite(durationMinutes) || durationMinutes <= 0) {
    return res.status(400).json({ error: 'Invalid durationMinutes' })
  }

  if (!isWorkingDay(date)) {
    return res.status(200).json({ date, slots: [] })
  }

  try {
    const slots = await getAvailableSlots(date, durationMinutes)
    return res.status(200).json({ date, durationMinutes, slots })
  } catch (err) {
    console.error('availability error', err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
