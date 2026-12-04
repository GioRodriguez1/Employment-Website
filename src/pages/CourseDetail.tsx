import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { m } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { UpcomingBadge } from '@/components/coursework/CourseCard'
import { SkillBadge } from '@/components/shared/SkillBadge'
import { getCourse } from '@/data/coursework'
import { getProject } from '@/data/projects'
import { usePageTitle } from '@/hooks/usePageTitle'
import NotFound from '@/pages/NotFound'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = getCourse(slug)
  usePageTitle(course ? `${course.code}: ${course.title}` : 'Course not found')

  if (!course) return <NotFound />

  const related = (course.relatedProjects ?? [])
    .map(getProject)
    .filter((p) => p !== undefined)

  return (
    <m.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20"
    >
      <Link
        to="/coursework"
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 rounded-md text-sm"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> All coursework
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-primary font-mono text-sm">
            {course.code} · {course.subject}
          </p>
          {course.upcoming && <UpcomingBadge term={course.upcoming} />}
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          {course.title}
        </h1>
        <p className="text-muted-foreground mt-5 max-w-3xl text-lg">
          {course.description}
        </p>
      </header>

      <div className="mt-14 space-y-12">
        <BadgeSection
          title={course.upcoming ? 'Topics' : 'Topics Covered'}
          items={course.topics}
        />
        <BadgeSection title="Technologies" items={course.technologies} />
        <BulletSection
          title={course.upcoming ? 'Learning Goals' : 'Skills Developed'}
          items={course.skills}
        />
        <BulletSection title="Assignments" items={course.assignments} />

        {related.length > 0 && (
          <Section title="Related Projects">
            <ul className="grid gap-4 sm:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/projects/${p.slug}`}
                    className="group bg-background-secondary hover:border-primary/60 flex h-full flex-col rounded-lg border p-4 transition-colors"
                  >
                    <span className="inline-flex items-center gap-1 font-medium">
                      {p.title}
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-muted-foreground mt-1 line-clamp-2 text-sm">
                      {p.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </m.article>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function BadgeSection({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null
  return (
    <Section title={title}>
      <ul className="flex flex-wrap gap-2">
        {items.map((t) => (
          <li key={t}>
            <SkillBadge className="px-2.5 py-1 text-sm">{t}</SkillBadge>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function BulletSection({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null
  return (
    <Section title={title}>
      <ul className="text-muted-foreground marker:text-primary space-y-2">
        {items.map((item) => (
          <li key={item} className="ml-5 list-disc pl-1">
            {item}
          </li>
        ))}
      </ul>
    </Section>
  )
}
