import Stripe from 'stripe'
import type { BookingRecord } from '../../shared/booking-types.js'
import { getSiteUrl } from './env.js'

let stripeClient: Stripe | null = null

export function getStripe(): Stripe {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY
    if (!key) throw new Error('STRIPE_NOT_CONFIGURED')
    stripeClient = new Stripe(key)
  }
  return stripeClient
}

export async function createCheckoutSession(
  booking: BookingRecord,
): Promise<Stripe.Checkout.Session> {
  const stripe = getStripe()
  const siteUrl = getSiteUrl()

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    customer_email: booking.customer.email,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'eur',
          unit_amount: booking.priceCents,
          product_data: {
            name: booking.serviceName,
            description: `${booking.date} alle ${booking.time} — Veruska Nail Artist`,
          },
        },
      },
    ],
    metadata: {
      bookingId: booking.id,
      serviceId: booking.serviceId,
      date: booking.date,
      time: booking.time,
    },
    success_url: `${siteUrl}/prenota/conferma?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/prenota/annullata?booking_id=${booking.id}`,
  })

  return session
}

export function constructWebhookEvent(
  payload: string | Buffer,
  signature: string,
): Stripe.Event {
  const stripe = getStripe()
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!secret) throw new Error('WEBHOOK_SECRET_NOT_CONFIGURED')
  return stripe.webhooks.constructEvent(payload, signature, secret)
}
