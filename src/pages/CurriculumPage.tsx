import { PageSEO } from '@/components/seo/PageSEO'
import { Section } from '@/components/ui/Section'
import { curriculumCategories } from '@/data/curriculum'

export function CurriculumPage() {
  return (
    <>
      <PageSEO
        title="Curriculum e Formazione"
        description="Percorso formativo di Veruska: corsi LCN, K. Bandrovska School, nail form, ricostruzione gel, nail art e tecniche avanzate."
        path="/curriculum"
      />

      <section className="border-b border-cream-dark bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-rose-gold">
            Formazione continua
          </p>
          <h1 className="text-4xl md:text-5xl">La Mia Formazione</h1>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            Un percorso di crescita professionale costante, tra le migliori
            accademie italiane e internazionali del settore nail.
          </p>
        </div>
      </section>

      {curriculumCategories.map((category) => (
        <Section
          key={category.id}
          title={category.title}
          className={category.id === 'nail-art' ? 'bg-white' : ''}
        >
          <div className="space-y-6">
            {category.courses.map((course) => (
              <article
                key={course.id}
                className="rounded-2xl border border-cream-dark bg-cream/50 p-6 md:p-8"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <h3 className="text-xl">{course.title}</h3>
                  <span className="shrink-0 text-sm font-medium text-rose-gold">
                    {course.year}
                  </span>
                </div>
                <p className="mt-1 text-sm uppercase tracking-wider text-charcoal/50">
                  {course.school}
                </p>
                <p className="mt-4 leading-relaxed text-charcoal/75">
                  {course.description}
                </p>
              </article>
            ))}
          </div>
        </Section>
      ))}
    </>
  )
}
