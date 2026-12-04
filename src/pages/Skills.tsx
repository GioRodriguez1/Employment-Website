import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/ui/button'
import { SearchBar } from '@/components/shared/SearchBar'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { SkillsGrid } from '@/components/skills/SkillsGrid'
import { skills } from '@/data/skills'
import { usePageTitle } from '@/hooks/usePageTitle'
import { cn } from '@/lib/utils'
import { skillCategories, type SkillCategory } from '@/types/skill'

// Only offer categories that have at least one skill.
const usedCategories = skillCategories.filter((c) =>
  skills.some((s) => s.category === c),
)

function asCategory(value: string | null): SkillCategory | null {
  return usedCategories.find((c) => c === value) ?? null
}

export default function Skills() {
  usePageTitle('Skills')
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const category = asCategory(params.get('category'))
  const selected = params.get('skill')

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

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return usedCategories
      .filter((c) => !category || c === category)
      .map((c) => ({
        category: c,
        skills: skills.filter(
          (s) =>
            s.category === c &&
            (!q ||
              [s.name, ...(s.aliases ?? [])].some((n) =>
                n.toLowerCase().includes(q),
              )),
        ),
      }))
      .filter((g) => g.skills.length > 0)
  }, [query, category])

  const shown = groups.reduce((n, g) => n + g.skills.length, 0)
  const filtering = Boolean(query || category)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <SectionHeader
        as="h1"
        eyebrow="// skills"
        title="Skills"
        description="Technologies and competencies, each backed by real projects, coursework, or professional experience. Select a skill to see where I’ve used it."
      />

      <div className="mt-10 space-y-4">
        <div className="max-w-xl">
          <SearchBar
            value={query}
            onChange={(v) => update('q', v)}
            label="Search skills"
            placeholder="Search skills"
          />
        </div>
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap gap-2"
        >
          {[null, ...usedCategories].map((c) => {
            const active = c === category
            return (
              <button
                key={c ?? 'all'}
                type="button"
                aria-pressed={active}
                onClick={() => update('category', c)}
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

      <p className="text-muted-foreground mt-6 text-sm" aria-live="polite">
        {filtering
          ? `Showing ${shown} of ${skills.length} skills`
          : `${skills.length} skills`}
      </p>

      <div className="mt-4">
        {groups.length > 0 ? (
          <SkillsGrid
            groups={groups}
            selected={selected}
            onSelect={(name) => update('skill', name)}
          />
        ) : (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <p className="font-medium">No skills match those filters.</p>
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
