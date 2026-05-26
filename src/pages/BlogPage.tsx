import { Link } from 'react-router-dom'
import { PageSEO } from '@/components/seo/PageSEO'
import { Section } from '@/components/ui/Section'
import { blogPosts } from '@/data/blog'

export function BlogPage() {
  return (
    <>
      <PageSEO
        title="Blog Nail Art e Bellezza"
        description="Consigli su manicure professionale, nail art e prenotazione trattamenti. Il blog di Veruska Nail Artist Milano."
        path="/blog"
      />

      <section className="border-b border-cream-dark bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl">Blog</h1>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            Articoli e consigli su nail art, manicure e cura delle unghie.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col rounded-2xl border border-cream-dark bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <time
                dateTime={post.date}
                className="text-xs uppercase tracking-widest text-rose-gold"
              >
                {new Date(post.date).toLocaleDateString('it-IT', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}{' '}
                · {post.readTime}
              </time>
              <h2 className="mt-3 text-xl">
                <Link
                  to={`/blog/${post.slug}`}
                  className="hover:text-rose-gold transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">
                {post.excerpt}
              </p>
              <Link
                to={`/blog/${post.slug}`}
                className="mt-4 text-sm font-medium uppercase tracking-widest text-rose-gold hover:underline"
              >
                Leggi l&apos;articolo
              </Link>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
