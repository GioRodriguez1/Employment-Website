import { certifications } from '@/data/certifications'
import { courses } from '@/data/coursework'
import { experience } from '@/data/experience'
import { projects } from '@/data/projects'
import type { Certification } from '@/types/certification'
import type { Course } from '@/types/course'
import type { Experience } from '@/types/experience'
import type { Project } from '@/types/project'
import type { Skill } from '@/types/skill'

export interface SkillEvidence {
  projects: Project[]
  courses: Course[]
  experience: Experience[]
  certifications: Certification[]
}

/**
 * Where a skill has actually been used. Upcoming courses don't count,
 * since the skill hasn't been practiced yet.
 */
export function getSkillEvidence(skill: Skill): SkillEvidence {
  const names = new Set(
    [skill.name, ...(skill.aliases ?? [])].map((n) => n.toLowerCase()),
  )
  const matches = (values: string[]) =>
    values.some((v) => names.has(v.toLowerCase()))

  return {
    projects: projects.filter(
      (p) => skill.projects?.includes(p.slug) || matches(p.technologies),
    ),
    courses: courses.filter(
      (c) =>
        !c.upcoming && matches([...c.technologies, ...c.topics, ...c.skills]),
    ),
    experience: experience.filter((e) => matches(e.skills)),
    // Like upcoming courses, in-progress certifications don't count yet.
    certifications: certifications.filter(
      (c) => c.status === 'earned' && matches(c.skills ?? []),
    ),
  }
}

export function evidenceCount(e: SkillEvidence) {
  return (
    e.projects.length +
    e.courses.length +
    e.experience.length +
    e.certifications.length
  )
}
