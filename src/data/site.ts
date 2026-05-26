export const SITE_URL =
  import.meta.env.VITE_SITE_URL ?? 'https://www.veruskanailartist.it'

export const site = {
  name: 'Veruska Nail Artist & Beauty',
  tagline: 'Salone di Nail Art e Bellezza',
  address: {
    street: 'Via Renzo e Lucia 1',
    city: 'Milano',
    country: 'IT',
    full: 'Via Renzo e Lucia 1, Milano',
  },
  email: 'info@veruskanailartist.it',
  year: 2026,
} as const

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/book-online', label: 'Prenota online' },
  { to: '/blog', label: 'Blog' },
] as const
