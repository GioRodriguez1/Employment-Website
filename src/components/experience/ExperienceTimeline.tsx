import { m, type Variants } from 'motion/react'
import { ExperienceCard } from '@/components/experience/ExperienceCard'
import type { Experience } from '@/types/experience'

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const entry: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

/** Vertical timeline, most recent role first. */
export function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <m.ol
      variants={list}
      initial="hidden"
      animate="show"
      className="border-border relative space-y-8 border-l pl-6 sm:pl-10"
    >
      {items.map((job) => (
        // id lets other pages link to a role, e.g. /experience#federal-industries.
        <m.li
          key={job.id}
          id={job.id}
          variants={entry}
          className="relative scroll-mt-24"
        >
          <span
            aria-hidden="true"
            className="bg-primary ring-background absolute top-7 -left-[calc(1.5rem+5px)] size-2.5 rounded-full ring-4 sm:-left-[calc(2.5rem+5px)]"
          />
          <ExperienceCard job={job} />
        </m.li>
      ))}
    </m.ol>
  )
}
