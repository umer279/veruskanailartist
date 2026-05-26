import { Link, useParams } from 'react-router-dom'
import { PageSEO } from '@/components/seo/PageSEO'
import { blogPostingSchema } from '@/components/seo/schemas'
import { ButtonLink } from '@/components/ui/Button'
import { getBlogPost } from '@/data/blog'

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getBlogPost(slug) : undefined

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl">Articolo non trovato</h1>
        <Link to="/blog" className="mt-6 inline-block text-rose-gold hover:underline">
          Torna al blog
        </Link>
      </div>
    )
  }

  return (
    <>
      <PageSEO
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        jsonLd={blogPostingSchema({
          title: post.title,
          description: post.excerpt,
          slug: post.slug,
          date: post.date,
          author: post.author,
        })}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="text-sm uppercase tracking-widest text-rose-gold hover:underline"
        >
          ← Blog
        </Link>
        <header className="mt-6 border-b border-cream-dark pb-8">
          <time
            dateTime={post.date}
            className="text-xs uppercase tracking-widest text-charcoal/50"
          >
            {new Date(post.date).toLocaleDateString('it-IT', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}{' '}
            · {post.readTime} · {post.author}
          </time>
          <h1 className="mt-4 text-3xl md:text-4xl">{post.title}</h1>
          <p className="mt-4 text-lg text-charcoal/70">{post.excerpt}</p>
        </header>
        <div className="prose prose-lg mt-8 max-w-none space-y-6 text-charcoal/80">
          {post.content.map((paragraph, i) => (
            <p key={i} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-12 border-t border-cream-dark pt-8">
          <ButtonLink to="/book-online" variant="primary">
            Prenota un trattamento
          </ButtonLink>
        </div>
      </article>
    </>
  )
}
