import { PageSEO } from '@/components/seo/PageSEO'
import { ButtonLink } from '@/components/ui/Button'
import { GalleryGrid } from '@/components/ui/GalleryGrid'
import { Section } from '@/components/ui/Section'
import { galleryImages } from '@/data/gallery'

export function PortfolioPage() {
  return (
    <>
      <PageSEO
        title="Portfolio Nail Art"
        description="Galleria dei lavori di Veruska Nail Artist: manicure, ricostruzioni, nail art e semipermanente. Milano."
        path="/portfolio"
      />

      <section className="border-b border-cream-dark bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl">Pagina Portfolio</h1>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            Una selezione dei miei lavori più recenti. Ogni set è realizzato su
            misura, con attenzione alla forma, al colore e alla durata nel tempo.
          </p>
        </div>
      </section>

      <Section title="I Miei Lavori">
        <GalleryGrid images={galleryImages} />
        <p className="mt-10 text-center text-sm text-charcoal/60">
          Altri lavori in arrivo — seguici per scoprire le ultime creazioni.
        </p>
        <div className="mt-8 text-center">
          <ButtonLink to="/book-online" variant="primary">
            Prenota il tuo trattamento
          </ButtonLink>
        </div>
      </Section>
    </>
  )
}
