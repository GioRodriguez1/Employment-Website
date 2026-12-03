import { useState } from 'react'
import { CalendarDays, ChevronDown, MapPin } from 'lucide-react'
import { SkillBadge } from '@/components/shared/SkillBadge'
import { cn } from '@/lib/utils'
import type { Experience } from '@/types/experience'

/** Number of highlights shown before "Show more". */
const PREVIEW_COUNT = 3

export function ExperienceCard({ job }: { job: Experience }) {
  const [expanded, setExpanded] = useState(false)
  const hiddenCount = job.highlights.length - PREVIEW_COUNT
  const canExpand = hiddenCount > 0
  const visible =
    expanded || !canExpand
      ? job.highlights
      : job.highlights.slice(0, PREVIEW_COUNT)
  const listId = `${job.id}-highlights`

  return (
    <article className="bg-background-secondary hover:border-primary/40 rounded-xl border p-6 transition-colors">
      <header className="flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">{job.position}</h2>
          <p className="text-primary mt-0.5 font-medium">{job.employer}</p>
        </div>
        <div className="text-muted-foreground flex flex-col gap-1 text-sm sm:items-end sm:text-right">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <CalendarDays className="size-4" aria-hidden="true" />
            {job.start} – {job.end}
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <MapPin className="size-4" aria-hidden="true" />
            {job.location}
          </span>
        </div>
      </header>

      <ul
        id={listId}
        className="text-muted-foreground marker:text-primary mt-5 space-y-2.5"
      >
        {visible.map((highlight) => (
          <li key={highlight} className="ml-5 list-disc pl-1 leading-relaxed">
            {highlight}
          </li>
        ))}
      </ul>

      {canExpand && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          aria-controls={listId}
          className="text-primary mt-3 inline-flex items-center gap-1 rounded-md text-sm font-medium hover:underline"
        >
          {expanded ? 'Show less' : `Show ${hiddenCount} more`}
          <ChevronDown
            className={cn(
              'size-4 transition-transform',
              expanded && 'rotate-180',
            )}
            aria-hidden="true"
          />
        </button>
      )}

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills used">
        {job.skills.map((skill) => (
          <li key={skill}>
            <SkillBadge>{skill}</SkillBadge>
          </li>
        ))}
      </ul>
    </article>
  )
}
