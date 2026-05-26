import { Link } from 'react-router-dom'
import { PageSEO } from '@/components/seo/PageSEO'

export function NotFoundPage() {
  return (
    <>
      <PageSEO
        title="Pagina non trovata"
        description="La pagina richiesta non esiste."
        path="/404"
      />
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-5xl">404</h1>
        <p className="mt-4 text-charcoal/70">Pagina non trovata.</p>
        <Link
          to="/"
          className="mt-8 inline-block text-rose-gold hover:underline"
        >
          Torna alla home
        </Link>
      </div>
    </>
  )
}
