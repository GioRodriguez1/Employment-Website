import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/ui/button'
import { CourseCard } from '@/components/coursework/CourseCard'
import { CourseFilters } from '@/components/coursework/CourseFilters'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { courses } from '@/data/coursework'
import { usePageTitle } from '@/hooks/usePageTitle'
import { filterCourses } from '@/lib/filterCourses'
import { courseSubjects, type CourseSubject } from '@/types/course'

// Only offer filters that match at least one course.
const usedSubjects = courseSubjects.filter((s) =>
  courses.some((c) => c.subject === s),
)
const usedTechnologies = [
  ...new Set(courses.flatMap((c) => c.technologies)),
].sort((a, b) => a.localeCompare(b))

function asSubject(value: string | null): CourseSubject | null {
  return usedSubjects.find((s) => s === value) ?? null
}

export default function Coursework() {
  usePageTitle('Coursework')
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const subject = asSubject(params.get('subject'))
  const technology = usedTechnologies.includes(params.get('tech') ?? '')
    ? params.get('tech')
    : null

  const update = (key: string, value: string | null) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )

  const results = useMemo(
    () => filterCourses(courses, { query, subject, technology }),
    [query, subject, technology],
  )
  const filtering = Boolean(query || subject || technology)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <SectionHeader
        as="h1"
        eyebrow="// coursework"
        title="Coursework"
        description="Computer Science and Philosophy courses from the University of Wisconsin–Madison."
      />

      <div className="mt-10">
        <CourseFilters
          query={query}
          onQueryChange={(v) => update('q', v)}
          subjects={usedSubjects}
          subject={subject}
          onSubjectChange={(v) => update('subject', v)}
          technologies={usedTechnologies}
          technology={technology}
          onTechnologyChange={(v) => update('tech', v)}
        />
      </div>

      <p className="text-muted-foreground mt-6 text-sm" aria-live="polite">
        {filtering
          ? `Showing ${results.length} of ${courses.length} courses`
          : `${courses.length} courses`}
      </p>

      <div className="mt-4">
        {results.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map((course) => (
              <li key={course.slug}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <p className="font-medium">No courses match those filters.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setParams({}, { replace: true })}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
