import { SearchBar } from '@/components/shared/SearchBar'
import { cn } from '@/lib/utils'
import type { ProjectCategory } from '@/types/project'

interface ProjectFiltersProps {
  query: string
  onQueryChange: (value: string) => void
  categories: ProjectCategory[]
  category: ProjectCategory | null
  onCategoryChange: (value: ProjectCategory | null) => void
  technologies: string[]
  technology: string | null
  onTechnologyChange: (value: string | null) => void
}

export function ProjectFilters({
  query,
  onQueryChange,
  categories,
  category,
  onCategoryChange,
  technologies,
  technology,
  onTechnologyChange,
}: ProjectFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_14rem]">
        <SearchBar
          value={query}
          onChange={onQueryChange}
          label="Search projects"
          placeholder="Search by name, description, or technology"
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

      <div
        role="group"
        aria-label="Filter by category"
        className="flex flex-wrap gap-2"
      >
        {[null, ...categories].map((c) => {
          const active = c === category
          return (
            <button
              key={c ?? 'all'}
              type="button"
              aria-pressed={active}
              onClick={() => onCategoryChange(c)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'bg-background-secondary text-muted-foreground hover:border-primary/50 hover:text-foreground',
              )}
            >
              {c ?? 'All'}
            </button>
          )
        })}
      </div>
    </div>
  )
}
