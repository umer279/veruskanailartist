import { SITE_URL, site } from '@/data/site'
import { services } from '@/data/services'

export function beautySalonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: site.name,
    description:
      'Salone di nail art e bellezza a Milano. Manicure, semipermanente, ricostruzioni e nail art professionali.',
    url: SITE_URL,
    image: `${SITE_URL}/images/hero.jpg`,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servizi nail art',
      itemListElement: services.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
        },
        price: (service.priceCents / 100).toFixed(2),
        priceCurrency: 'EUR',
      })),
    },
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/book-online`,
        inLanguage: 'it',
        actionPlatform: [
          'http://schema.org/DesktopWebPlatform',
          'http://schema.org/MobileWebPlatform',
        ],
      },
      result: {
        '@type': 'Reservation',
        name: 'Prenotazione trattamento nail art',
      },
    },
  }
}

export function blogPostingSchema(post: {
  title: string
  description: string
  slug: string
  date: string
  author: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
    },
  }
}
