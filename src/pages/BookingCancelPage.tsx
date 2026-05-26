import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageSEO } from '@/components/seo/PageSEO'
import { ButtonLink } from '@/components/ui/Button'
import { fetchBooking } from '@/lib/booking-api'

export function BookingCancelPage() {
  const [params] = useSearchParams()
  const bookingId = params.get('booking_id')
  const [retryPath, setRetryPath] = useState('/book-online')

  useEffect(() => {
    if (!bookingId) return
    fetchBooking(bookingId)
      .then((booking) => {
        if (booking.serviceId) {
          setRetryPath(`/prenota/${booking.serviceId}`)
        }
      })
      .catch(() => {
        setRetryPath('/book-online')
      })
  }, [bookingId])

  return (
    <>
      <PageSEO
        title="Prenotazione annullata"
        description="Il pagamento non è stato completato."
        path="/prenota/annullata"
        noindex
      />

      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <h1 className="text-2xl sm:text-3xl">Prenotazione non completata</h1>
        <p className="mt-4 text-charcoal/70">
          Il pagamento è stato annullato o interrotto. Lo slot non è stato
          confermato definitivamente.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink to={retryPath} variant="primary" className="w-full sm:w-auto">
            Riprova prenotazione
          </ButtonLink>
          <ButtonLink to="/book-online" variant="outline" className="w-full sm:w-auto">
            Tutti i servizi
          </ButtonLink>
        </div>
        <p className="mt-8 text-sm text-charcoal/50">
          <Link to="/" className="text-rose-gold hover:underline">
            Torna alla home
          </Link>
        </p>
      </div>
    </>
  )
}
