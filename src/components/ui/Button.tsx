import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'outline'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-charcoal text-cream hover:bg-charcoal-soft focus-visible:ring-rose-gold',
  secondary:
    'bg-rose-gold text-charcoal hover:bg-rose-gold-light focus-visible:ring-charcoal',
  outline:
    'border border-charcoal/30 bg-transparent text-charcoal hover:border-rose-gold hover:text-rose-gold focus-visible:ring-rose-gold',
}

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant
  external?: boolean
}

const baseClasses =
  'inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-3 text-sm font-medium tracking-wide uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  variant = 'primary',
  className = '',
  external,
  children,
  to,
  ...props
}: ButtonLinkProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`

  if (external && typeof to === 'string') {
    return (
      <a
        href={to}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...(props as ComponentProps<'a'>)}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  )
}
