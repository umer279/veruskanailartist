import { PageSEO } from '@/components/seo/PageSEO'
import { beautySalonSchema } from '@/components/seo/schemas'
import { ButtonLink } from '@/components/ui/Button'
import { GalleryGrid } from '@/components/ui/GalleryGrid'
import { Section } from '@/components/ui/Section'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { TestimonialCard } from '@/components/ui/TestimonialCard'
import { SafeImage } from '@/components/ui/SafeImage'
import { galleryImages } from '@/data/gallery'
import { services } from '@/data/services'
import { site } from '@/data/site'
import { testimonials } from '@/data/testimonials'

export function HomePage() {
  const featuredServices = services.slice(0, 6)

  return (
    <>
      <PageSEO
        title="Manicure e Nail Art Milano"
        description="Veruska Nail Artist & Beauty: trattamenti nail art professionali a Milano. Manicure, semipermanente, ricostruzioni e nail art su misura. Prenota online."
        path="/"
        jsonLd={beautySalonSchema()}
      />

      <section className="relative flex min-h-[70dvh] items-center overflow-hidden sm:min-h-[85vh]">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/hero.jpg"
            alt="Salone nail art Veruska Milano"
            priority
            className="min-h-[70dvh] object-cover sm:min-h-[85vh]"
          />
          <div className="absolute inset-0 bg-charcoal/50" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-rose-gold-light">
            {site.tagline}
          </p>
          <h1 className="mb-6 max-w-3xl text-3xl leading-tight text-cream sm:text-4xl md:text-6xl lg:text-7xl">
            Bellezza,
            <br />
            Precisione
            <br />
            e Stile su Misura
          </h1>
          <p className="mb-10 max-w-xl text-lg text-cream/90">
            Trattamenti nail artist professionali pensati per valorizzare la tua
            personalità, con attenzione ai dettagli, qualità dei prodotti e cura
            dell&apos;esperienza.
          </p>
          <ButtonLink to="/book-online" variant="secondary">
            Prenota Ora
          </ButtonLink>
        </div>
      </section>

      <Section id="lavori" title="I Miei Lavori" subtitle="Portfolio">
        <GalleryGrid images={galleryImages.slice(0, 6)} />
        <div className="mt-8 text-center">
          <ButtonLink to="/portfolio" variant="outline">
            Vedi tutto il portfolio
          </ButtonLink>
        </div>
      </Section>

      <Section
        id="servizi"
        title="Servizi in Primo Piano"
        subtitle="Trattamenti"
        className="bg-white"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink to="/book-online" variant="primary">
            Tutti i servizi
          </ButtonLink>
        </div>
      </Section>

      <Section
        id="testimonianze"
        title="Cosa dicono di noi"
        subtitle="Recensioni"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </Section>

      <Section dark className="text-center">
        <h2 className="mb-6 text-3xl md:text-5xl">L&apos;arte nelle tue mani</h2>
        <p className="mx-auto mb-8 max-w-lg text-cream/80">
          Prenota il tuo trattamento e vivi un&apos;esperienza di bellezza
          personalizzata nel cuore di Milano.
        </p>
        <ButtonLink to="/book-online" variant="secondary">
          Prenota Ora
        </ButtonLink>
      </Section>
    </>
  )
}
