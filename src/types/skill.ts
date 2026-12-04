// Display order. The Skills page lays these out two per row, so neighbors
// are paired by similar height to keep rows even (e.g. Cybersecurity with
// IT Infrastructure). Recheck the pairing after adding many skills.
export const skillCategories = [
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Databases',
  'Mobile Development',
  'Networking',
  'Developer Tools',
  'Artificial Intelligence',
  'Cybersecurity',
  'IT Infrastructure',
] as const

export type SkillCategory = (typeof skillCategories)[number]

export interface Skill {
  name: string
  category: SkillCategory
  /**
   * Other spellings to match against project/course technologies and topics
   * and experience skills (case-insensitive), e.g. "NIST CSF".
   */
  aliases?: string[]
  /** Project slugs that use this skill but don't list it as a technology. */
  projects?: string[]
}
