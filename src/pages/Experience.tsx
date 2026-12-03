import { ExperienceTimeline } from '@/components/experience/ExperienceTimeline'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { experience } from '@/data/experience'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function Experience() {
  usePageTitle('Experience')

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20">
      <SectionHeader
        as="h1"
        eyebrow="// experience"
        title="Experience"
        description="Cybersecurity risk management, IT operations roles."
      />
      <div className="mt-12">
        <ExperienceTimeline items={experience} />
      </div>
    </section>
  )
}
