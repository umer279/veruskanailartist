import type { Service } from '@/data/services'
import { ButtonLink } from './Button'

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex flex-col rounded-2xl border border-cream-dark bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="mb-2 text-xl">{service.name}</h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-charcoal/70">
        {service.description}
      </p>
      <div className="mb-6 flex items-center justify-between border-t border-cream-dark pt-4 text-sm">
        <span className="text-charcoal/60">{service.duration}</span>
        <span className="font-medium text-rose-gold">{service.priceLabel}</span>
      </div>
      <ButtonLink to={`/prenota/${service.id}`} variant="outline">
        Prenota Ora
      </ButtonLink>
    </article>
  )
}
