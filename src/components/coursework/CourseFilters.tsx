import { SearchBar } from '@/components/shared/SearchBar'
import { cn } from '@/lib/utils'
import type { CourseSubject } from '@/types/course'

interface CourseFiltersProps {
  query: string
  onQueryChange: (value: string) => void
  subjects: CourseSubject[]
  subject: CourseSubject | null
  onSubjectChange: (value: CourseSubject | null) => void
  technologies: string[]
  technology: string | null
  onTechnologyChange: (value: string | null) => void
}

export function CourseFilters({
  query,
  onQueryChange,
  subjects,
  subject,
  onSubjectChange,
  technologies,
  technology,
  onTechnologyChange,
}: CourseFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_14rem]">
        <SearchBar
          value={query}
          onChange={onQueryChange}
          label="Search courses"
          placeholder="Search by course code, title, topic, or technology"
        />
        <div>
          <label htmlFor="tech-filter" className="sr-only">
            Filter by technology
          </label>
          <select
            id="tech-filter"
            value={technology ?? ''}
            onChange={(e) => onTechnologyChange(e.target.value || null)}
            className="bg-background-secondary focus-visible:ring-ring/50 h-10 w-full rounded-md border px-3 text-sm focus-visible:ring-[3px] focus-visible:outline-none"
          >
            <option value="">All technologies</option>
            {technologies.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Subject chips only help once there is more than one subject. */}
      {subjects.length > 1 && (
        <div
          role="group"
          aria-label="Filter by subject"
          className="flex flex-wrap gap-2"
        >
          {[null, ...subjects].map((s) => {
            const active = s === subject
            return (
              <button
                key={s ?? 'all'}
                type="button"
                aria-pressed={active}
                onClick={() => onSubjectChange(s)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'bg-background-secondary text-muted-foreground hover:border-primary/50 hover:text-foreground',
                )}
              >
                {s ?? 'All'}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
