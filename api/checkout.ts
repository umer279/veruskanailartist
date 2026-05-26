import type { VercelRequest, VercelResponse } from '@vercel/node'
import { cancelBooking, createBooking, updateBookingStripeSession } from './lib/bookings.js'
import { handleOptions, setCorsHeaders } from './lib/cors.js'
import { isPaymentEnabled } from './lib/env.js'
import { createCheckoutSession } from './lib/stripe.js'
import { createBookingSchema } from './lib/validate.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (handleOptions(req, res)) return
  setCorsHeaders(req, res)

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!isPaymentEnabled()) {
    return res.status(403).json({
      error: 'Payment is disabled. Use /api/bookings instead.',
    })
  }

  const parsed = createBookingSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid input', details: parsed.error.flatten() })
  }

  try {
    const booking = await createBooking(parsed.data, 'pending')
    const session = await createCheckoutSession(booking)
    await updateBookingStripeSession(booking.id, session.id)

    if (!session.url) {
      await cancelBooking(booking.id)
      return res.status(500).json({ error: 'Could not create checkout session' })
    }

    return res.status(200).json({
      checkoutUrl: session.url,
      bookingId: booking.id,
      sessionId: session.id,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'UNKNOWN'
    if (message === 'STRIPE_NOT_CONFIGURED') {
      return res.status(503).json({ error: 'Stripe not configured' })
    }
    if (message === 'SERVICE_NOT_FOUND') {
      return res.status(400).json({ error: 'Service not found' })
    }
    if (message === 'INVALID_SLOT') {
      return res.status(400).json({ error: 'Invalid time slot' })
    }
    if (message === 'SLOT_UNAVAILABLE') {
      return res.status(409).json({ error: 'Slot no longer available' })
    }
    console.error('checkout error', err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
