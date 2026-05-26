import { useState } from 'react'

type SafeImageProps = {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  priority?: boolean
  placeholder?: boolean
}

function ImagePlaceholder({ alt }: { alt: string }) {
  return (
    <div
      className="flex h-full min-h-[200px] w-full flex-col items-center justify-center bg-cream-dark p-6 text-center"
      role="img"
      aria-label={alt}
    >
      <svg
        className="mb-3 h-12 w-12 text-rose-gold/60"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <span className="text-sm uppercase tracking-widest text-charcoal/50">
        In arrivo
      </span>
    </div>
  )
}

export function SafeImage({
  src,
  alt,
  className = '',
  width = 800,
  height = 800,
  priority = false,
  placeholder = false,
}: SafeImageProps) {
  const [error, setError] = useState(false)

  if (placeholder || !src || error) {
    return <ImagePlaceholder alt={alt} />
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
