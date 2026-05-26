import type { Service } from '@/data/services'
import { ENABLE_PAYMENT } from '@/config/features'

type BookingSummaryProps = {
  service: Service
  date: string
  time: string
  customerName: string
}

export function BookingSummary({
  service,
  date,
  time,
  customerName,
}: BookingSummaryProps) {
  const formattedDate = new Date(date + 'T12:00:00').toLocaleDateString(
    'it-IT',
    { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
  )

  return (
    <div className="rounded-2xl border border-cream-dark bg-cream/50 p-6">
      <h3 className="mb-4 font-display text-xl">Riepilogo</h3>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-charcoal/60">Servizio</dt>
          <dd className="text-right font-medium">{service.name}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-charcoal/60">Data</dt>
          <dd className="text-right">{formattedDate}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-charcoal/60">Orario</dt>
          <dd className="text-right">{time}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-charcoal/60">Durata</dt>
          <dd className="text-right">{service.duration}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-charcoal/60">Cliente</dt>
          <dd className="text-right">{customerName}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-cream-dark pt-2">
          <dt className="text-charcoal/60">Totale</dt>
          <dd className="text-right font-medium text-rose-gold">
            {service.priceLabel}
            {service.priceFrom && (
              <span className="mt-1 block text-xs font-normal text-charcoal/50">
                Importo minimo; saldo in salone se diverso
              </span>
            )}
          </dd>
        </div>
      </dl>
      {ENABLE_PAYMENT && (
        <p className="mt-4 text-xs text-charcoal/50">
          Verrai reindirizzata/o a Stripe per il pagamento sicuro con carta.
        </p>
      )}
    </div>
  )
}
