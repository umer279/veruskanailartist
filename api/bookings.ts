import type { VercelRequest, VercelResponse } from '@vercel/node'
import { createBooking, getBooking } from './lib/bookings.js'
import { handleOptions, setCorsHeaders } from './lib/cors.js'
import { isPaymentEnabled } from './lib/env.js'
import { createBookingSchema } from './lib/validate.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (handleOptions(req, res)) return
  setCorsHeaders(req, res)

  if (req.method === 'GET') {
    const id = req.query.id as string | undefined
    if (!id) return res.status(400).json({ error: 'Missing id' })
    const booking = await getBooking(id)
    if (!booking) return res.status(404).json({ error: 'Not found' })
    return res.status(200).json({ booking })
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (isPaymentEnabled()) {
    return res.status(403).json({
      error: 'Direct booking disabled when payment is enabled. Use /api/checkout.',
    })
  }

  const parsed = createBookingSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid input', details: parsed.error.flatten() })
  }

  try {
    const booking = await createBooking(parsed.data, 'confirmed')
    return res.status(201).json({ booking })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'UNKNOWN'
    if (message === 'SERVICE_NOT_FOUND') {
      return res.status(400).json({ error: 'Service not found' })
    }
    if (message === 'INVALID_SLOT') {
      return res.status(400).json({ error: 'Invalid time slot' })
    }
    if (message === 'SLOT_UNAVAILABLE') {
      return res.status(409).json({ error: 'Slot no longer available' })
    }
    console.error('booking error', err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
