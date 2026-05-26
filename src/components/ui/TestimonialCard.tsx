import type { Testimonial } from '@/data/testimonials'

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <blockquote className="rounded-2xl border border-cream-dark bg-white p-8 shadow-sm">
      <p className="mb-6 text-lg leading-relaxed text-charcoal/80">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <footer className="text-sm font-medium uppercase tracking-widest text-rose-gold">
        {testimonial.author}
      </footer>
    </blockquote>
  )
}
