import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageSEO } from '@/components/seo/PageSEO'
import { ButtonLink } from '@/components/ui/Button'
import { ENABLE_PAYMENT } from '@/config/features'
import { fetchBooking } from '@/lib/booking-api'
import type { BookingRecord } from '../../shared/booking-types'

export function BookingSuccessPage() {
  const [params] = useSearchParams()
  const bookingId = params.get('booking_id')
  const sessionId = params.get('session_id')
  const [booking, setBooking] = useState<BookingRecord | null>(null)
  const [loading, setLoading] = useState(() => Boolean(bookingId))

  useEffect(() => {
    if (!bookingId) return
    fetchBooking(bookingId)
      .then(setBooking)
      .catch(() => setBooking(null))
      .finally(() => setLoading(false))
  }, [bookingId])

  return (
    <>
      <PageSEO
        title="Prenotazione confermata"
        description="La tua prenotazione è stata confermata."
        path="/prenota/conferma"
        noindex
      />

      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-rose-gold-light text-2xl text-charcoal">
          ✓
        </div>
        <h1 className="text-3xl">Prenotazione confermata</h1>
        <p className="mt-4 text-charcoal/70">
          {ENABLE_PAYMENT && sessionId
            ? 'Pagamento ricevuto. Ti aspettiamo in salone!'
            : 'Grazie! Ti aspettiamo in salone all\'orario scelto.'}
        </p>

        {loading && (
          <p className="mt-6 text-sm text-charcoal/50">Caricamento dettagli…</p>
        )}

        {booking && (
          <div className="mt-8 rounded-2xl border border-cream-dark bg-white p-6 text-left text-sm">
            <p>
              <strong>{booking.serviceName}</strong>
            </p>
            <p className="mt-2 text-charcoal/70">
              {booking.date} alle {booking.time}
            </p>
            <p className="mt-2 text-charcoal/70">{booking.customer.email}</p>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <ButtonLink to="/" variant="primary">
            Torna alla home
          </ButtonLink>
          <ButtonLink to="/book-online" variant="outline">
            Altri servizi
          </ButtonLink>
        </div>
      </div>
    </>
  )
}
