import { Link } from 'react-router-dom'
import { navLinks, site } from '@/data/site'

export function Footer() {
  return (
    <footer className="border-t border-cream-dark bg-charcoal text-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="mb-4 font-display text-2xl tracking-widest">
              L&apos;ARTE NELLE TUE MANI
            </p>
            <p className="text-sm text-cream/70">{site.tagline}</p>
          </div>

          <div>
            <h2 className="mb-4 text-sm uppercase tracking-widest text-rose-gold">
              Navigazione
            </h2>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/80 transition-colors hover:text-rose-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm uppercase tracking-widest text-rose-gold">
              Contatti
            </h2>
            <address className="not-italic text-sm text-cream/80">
              <p>{site.address.full}</p>
              <p className="mt-2">
                <Link
                  to="/book-online"
                  className="underline decoration-rose-gold/50 underline-offset-4 hover:text-rose-gold-light"
                >
                  Prenota online
                </Link>
              </p>
            </address>
          </div>
        </div>

        <p className="mt-12 border-t border-cream/10 pt-8 text-center text-xs text-cream/50">
          © {site.year} {site.name}. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  )
}
