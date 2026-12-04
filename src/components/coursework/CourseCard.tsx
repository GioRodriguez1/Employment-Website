import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { SkillBadge } from '@/components/shared/SkillBadge'
import type { Course } from '@/types/course'

const MAX_TOPICS = 4

export function UpcomingBadge({ term }: { term: string }) {
  return (
    <span className="border-primary/40 text-primary inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium">
      Upcoming · {term}
    </span>
  )
}

export function CourseCard({ course }: { course: Course }) {
  const extraTopics = course.topics.length - MAX_TOPICS

  return (
    <article className="group bg-background-secondary focus-within:border-primary/60 hover:border-primary/60 relative flex h-full flex-col rounded-xl border p-6 transition-colors">
      <div className="flex items-center justify-between gap-3">
        <p className="text-primary font-mono text-sm">{course.code}</p>
        {course.upcoming && <UpcomingBadge term={course.upcoming} />}
      </div>

      <h2 className="mt-1 text-xl font-semibold">
        {/* Stretched link: the whole card opens the detail page. */}
        <Link
          to={`/coursework/${course.slug}`}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none"
        >
          {course.title}
        </Link>
      </h2>

      <p className="text-muted-foreground mt-2 flex-1">{course.description}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
        {course.topics.slice(0, MAX_TOPICS).map((t) => (
          <li key={t}>
            <SkillBadge>{t}</SkillBadge>
          </li>
        ))}
        {extraTopics > 0 && (
          <li>
            <SkillBadge>+{extraTopics}</SkillBadge>
          </li>
        )}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4 border-t pt-4 text-sm">
        <span className="text-foreground inline-flex items-center gap-1 font-medium">
          View details
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        <span className="text-muted-foreground">{course.subject}</span>
      </div>
    </article>
  )
}
