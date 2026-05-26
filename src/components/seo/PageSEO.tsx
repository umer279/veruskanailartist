import { Helmet } from 'react-helmet-async'
import { SITE_URL } from '@/data/site'

type PageSEOProps = {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

export function PageSEO({
  title,
  description,
  path = '',
  image = '/images/hero.jpg',
  type = 'website',
  noindex = false,
  jsonLd,
}: PageSEOProps) {
  const canonical = `${SITE_URL}${path}`
  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`
  const fullTitle = title.includes('Veruska')
    ? title
    : `${title} | Veruska Nail Artist & Beauty`

  const jsonLdArray = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : []

  return (
    <Helmet>
      <html lang="it" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="it_IT" />
      <meta property="og:site_name" content="Veruska Nail Artist & Beauty" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLdArray.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
