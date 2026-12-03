import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/ui/button'
import { ProjectFilters } from '@/components/projects/ProjectFilters'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { projects } from '@/data/projects'
import { usePageTitle } from '@/hooks/usePageTitle'
import { filterProjects } from '@/lib/filterProjects'
import { projectCategories, type ProjectCategory } from '@/types/project'

// Only offer filters that match at least one project.
const usedCategories = projectCategories.filter((c) =>
  projects.some((p) => p.categories.includes(c)),
)
const usedTechnologies = [
  ...new Set(projects.flatMap((p) => p.technologies)),
].sort((a, b) => a.localeCompare(b))

function asCategory(value: string | null): ProjectCategory | null {
  return usedCategories.find((c) => c === value) ?? null
}

export default function Projects() {
  usePageTitle('Projects')
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const category = asCategory(params.get('category'))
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
    () => filterProjects(projects, { query, category, technology }),
    [query, category, technology],
  )
  const filtering = Boolean(query || category || technology)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <SectionHeader
        as="h1"
        eyebrow="// projects"
        title="Projects"
        description="Things I’ve built across cybersecurity, full-stack, mobile, and AI."
      />

      <div className="mt-10">
        <ProjectFilters
          query={query}
          onQueryChange={(v) => update('q', v)}
          categories={usedCategories}
          category={category}
          onCategoryChange={(v) => update('category', v)}
          technologies={usedTechnologies}
          technology={technology}
          onTechnologyChange={(v) => update('tech', v)}
        />
      </div>

      <p className="text-muted-foreground mt-6 text-sm" aria-live="polite">
        {filtering
          ? `Showing ${results.length} of ${projects.length} projects`
          : `${projects.length} projects`}
      </p>

      <div className="mt-4">
        {results.length > 0 ? (
          <ProjectGrid projects={results} />
        ) : (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <p className="font-medium">No projects match those filters.</p>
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
