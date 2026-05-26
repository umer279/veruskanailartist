import { Link, Navigate, useParams } from 'react-router-dom'
import { PageSEO } from '@/components/seo/PageSEO'
import { BookingWizard } from '@/components/booking/BookingWizard'
import { getServiceById } from '@/data/services'

export function BookingPage() {
  const { serviceId } = useParams<{ serviceId: string }>()
  const service = serviceId ? getServiceById(serviceId) : undefined

  if (serviceId && !service) {
    return <Navigate to="/book-online" replace />
  }

  return (
    <>
      <PageSEO
        title="Prenota il tuo trattamento"
        description="Prenota online manicure, semipermanente e ricostruzione unghie presso Veruska Nail Artist a Milano."
        path={serviceId ? `/prenota/${serviceId}` : '/prenota'}
      />

      <section className="border-b border-cream-dark bg-white py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/book-online"
            className="text-sm uppercase tracking-widest text-rose-gold hover:underline"
          >
            ← Tutti i servizi
          </Link>
          <h1 className="mt-4 text-3xl md:text-4xl">Prenota online</h1>
          {service && (
            <p className="mt-2 text-charcoal/70">
              {service.name} · {service.duration} · {service.priceLabel}
            </p>
          )}
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <BookingWizard />
        </div>
      </section>
    </>
  )
}
