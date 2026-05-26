import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
  dark?: boolean
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className = '',
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-12 md:py-24 ${dark ? 'bg-charcoal text-cream' : ''} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <header className="mb-12 text-center">
            {subtitle && (
              <p className="mb-2 text-sm uppercase tracking-[0.2em] text-rose-gold">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-balance">
                {title}
              </h2>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
