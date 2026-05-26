import { PageSEO } from '@/components/seo/PageSEO'
import { beautySalonSchema } from '@/components/seo/schemas'
import { Section } from '@/components/ui/Section'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { services } from '@/data/services'

export function BookOnlinePage() {
  return (
    <>
      <PageSEO
        title="Prenota Online"
        description="Prenota manicure, semipermanente, ricostruzione unghie e nail art a Milano. Scegli il servizio e prenota dal calendario online Veruska."
        path="/book-online"
        jsonLd={beautySalonSchema()}
      />

      <section className="border-b border-cream-dark bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl">Prenota Online</h1>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            Scegli il trattamento e completa la prenotazione in pochi passaggi.
            Ogni servizio include durata e prezzo indicativi.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Section>
    </>
  )
}
