import type { VercelRequest, VercelResponse } from '@vercel/node'
import type Stripe from 'stripe'
import {
  cancelBooking,
  confirmBooking,
  findBookingByStripeSession,
  getBooking,
} from '../lib/bookings.js'
import { constructWebhookEvent } from '../lib/stripe.js'

export const config = {
  api: {
    bodyParser: false,
  },
}

async function readRawBody(req: VercelRequest): Promise<Buffer> {
  if (Buffer.isBuffer(req.body)) return req.body
  if (typeof req.body === 'string') return Buffer.from(req.body)
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const signature = req.headers['stripe-signature']
  if (!signature || typeof signature !== 'string') {
    return res.status(400).json({ error: 'Missing stripe-signature' })
  }

  let event: Stripe.Event
  try {
    const rawBody = await readRawBody(req)
    event = constructWebhookEvent(rawBody, signature)
  } catch (err) {
    console.error('webhook signature error', err)
    return res.status(400).json({ error: 'Invalid signature' })
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session
      const bookingId = session.metadata?.bookingId
      if (bookingId) {
        await confirmBooking(bookingId, session.id)
      } else {
        const existing = await findBookingByStripeSession(session.id)
        if (existing) await confirmBooking(existing.id, session.id)
      }
    }

    if (event.type === 'checkout.session.expired') {
      const session = event.data.object as Stripe.Checkout.Session
      const bookingId = session.metadata?.bookingId
      if (bookingId) {
        const booking = await getBooking(bookingId)
        if (booking?.status === 'pending') await cancelBooking(bookingId)
      }
    }

    return res.status(200).json({ received: true })
  } catch (err) {
    console.error('webhook handler error', err)
    return res.status(500).json({ error: 'Webhook handler failed' })
  }
}
