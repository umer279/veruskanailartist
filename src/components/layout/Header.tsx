import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, site } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'

export function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const isHome = pathname === '/'
  const lightOnHero = isHome && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const linkClass = ({ isActive }: { isActive: boolean }) => {
    if (lightOnHero) {
      return `text-sm uppercase tracking-widest transition-colors hover:text-rose-gold-light ${
        isActive ? 'text-rose-gold-light' : 'text-cream/90'
      }`
    }
    return `text-sm uppercase tracking-widest transition-colors hover:text-rose-gold ${
      isActive ? 'text-rose-gold' : 'text-charcoal/80'
    }`
  }

  const barClass = lightOnHero
    ? 'border-b border-cream/10 bg-charcoal/40 backdrop-blur-sm'
    : scrolled
      ? 'border-b border-cream-dark bg-cream/95 shadow-sm backdrop-blur-md'
      : 'border-b border-transparent bg-cream/95 backdrop-blur-md'

  const brandClass = lightOnHero
    ? 'font-display text-lg tracking-widest text-cream'
    : 'font-display text-lg tracking-widest text-charcoal'

  const burgerClass = lightOnHero ? 'bg-cream' : 'bg-charcoal'

  const mobileMenu =
    menuOpen &&
    createPortal(
      <>
        <button
          type="button"
          className="fixed inset-0 z-[100] bg-charcoal/50 lg:hidden"
          aria-label="Chiudi menu"
          onClick={() => setMenuOpen(false)}
        />
        <div
          id="mobile-menu"
          className="fixed inset-y-0 right-0 z-[101] flex w-full max-w-sm min-h-dvh flex-col overflow-y-auto overscroll-contain bg-cream shadow-xl lg:hidden"
          style={{ paddingTop: 'calc(4.5rem + env(safe-area-inset-top))' }}
        >
          <nav
            className="flex flex-col gap-2 p-6 pb-[env(safe-area-inset-bottom)]"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base uppercase tracking-widest transition-colors ${
                    isActive
                      ? 'bg-charcoal text-cream'
                      : 'text-charcoal hover:bg-cream-dark'
                  }`
                }
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <ButtonLink
              to="/book-online"
              variant="primary"
              className="mt-4 w-full justify-center"
              onClick={() => setMenuOpen(false)}
            >
              Prenota Ora
            </ButtonLink>
          </nav>
        </div>
      </>,
      document.body,
    )

  return (
    <header
      className={`sticky top-0 pt-[env(safe-area-inset-top)] transition-all duration-300 ${menuOpen ? 'z-[102]' : 'z-50'}`}
    >
      <div className={`transition-all duration-300 ${barClass}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3" aria-label={site.name}>
            <img
              src="/images/logo.png"
              alt=""
              width={48}
              height={48}
              className="h-10 w-10 object-contain md:h-12 md:w-12"
            />
            <span className={`hidden sm:inline ${brandClass}`}>Veruska</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Principale">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}
            <ButtonLink to="/book-online" variant="primary">
              Prenota
            </ButtonLink>
          </nav>

          <button
            type="button"
            className={`relative inline-flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 rounded-lg p-2 lg:hidden ${menuOpen ? 'z-[102]' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`block h-0.5 w-6 transition-transform ${burgerClass} ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span
              className={`block h-0.5 w-6 transition-opacity ${burgerClass} ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-0.5 w-6 transition-transform ${burgerClass} ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {mobileMenu}
    </header>
  )
}
