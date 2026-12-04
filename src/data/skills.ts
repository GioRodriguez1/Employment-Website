import type { Skill } from '@/types/skill'

// Evidence (projects, coursework, experience) is found automatically by
// matching each name and alias against the other data files; see
// lib/skillEvidence.ts. Order within a category is the display order.
export const skills: Skill[] = [
  // Programming Languages
  { name: 'Python', category: 'Programming Languages' },
  { name: 'TypeScript', category: 'Programming Languages' },
  { name: 'JavaScript', category: 'Programming Languages' },
  { name: 'Java', category: 'Programming Languages' },
  { name: 'Kotlin', category: 'Programming Languages' },
  { name: 'C', category: 'Programming Languages' },
  { name: 'SQL', category: 'Programming Languages' },
  { name: 'Bash', category: 'Programming Languages' },
  {
    name: 'Assembly',
    category: 'Programming Languages',
    aliases: ['LC-3 Assembly'],
  },

  // Frontend Development
  { name: 'React', category: 'Frontend Development' },
  { name: 'HTML', category: 'Frontend Development' },
  { name: 'CSS', category: 'Frontend Development' },
  { name: 'p5.js', category: 'Frontend Development' },

  // Backend Development
  { name: 'FastAPI', category: 'Backend Development' },
  { name: 'REST APIs', category: 'Backend Development' },
  { name: 'SQLAlchemy', category: 'Backend Development' },
  { name: 'Socket.IO', category: 'Backend Development' },

  // Databases
  { name: 'MySQL', category: 'Databases' },
  { name: 'Redis', category: 'Databases' },
  { name: 'ChromaDB', category: 'Databases' },

  // Mobile Development
  { name: 'Jetpack Compose', category: 'Mobile Development' },
  { name: 'React Native', category: 'Mobile Development' },
  { name: 'Android Studio', category: 'Mobile Development' },
  {
    name: 'MVVM',
    category: 'Mobile Development',
    aliases: ['Structuring apps with MVVM'],
  },

  // Developer Tools
  { name: 'Git', category: 'Developer Tools' },
  { name: 'Docker', category: 'Developer Tools' },
  { name: 'GitLab CI/CD', category: 'Developer Tools' },
  { name: 'Vitest', category: 'Developer Tools' },
  { name: 'JUnit', category: 'Developer Tools' },
  { name: 'ESLint', category: 'Developer Tools' },
  { name: 'Prettier', category: 'Developer Tools' },
  { name: 'Linux', category: 'Developer Tools' },

  // Cybersecurity
  {
    name: 'NIST Cybersecurity Framework',
    category: 'Cybersecurity',
    aliases: ['NIST CSF'],
  },
  { name: 'Risk Assessment', category: 'Cybersecurity' },
  {
    name: 'Third-Party Risk Management',
    category: 'Cybersecurity',
    aliases: ['Third-Party Risk'],
  },
  { name: 'Incident Response', category: 'Cybersecurity' },
  { name: 'Ransomware Response', category: 'Cybersecurity' },
  { name: 'Business Continuity', category: 'Cybersecurity' },
  { name: 'Disaster Recovery', category: 'Cybersecurity' },
  { name: 'Tabletop Exercises', category: 'Cybersecurity' },
  { name: 'Endpoint Security', category: 'Cybersecurity' },
  { name: 'Sophos EDR', category: 'Cybersecurity' },
  { name: 'LogicGate', category: 'Cybersecurity' },
  {
    name: 'AI Security',
    category: 'Cybersecurity',
    projects: ['course-copilot'],
  },

  // Networking
  { name: 'TCP/IP', category: 'Networking' },
  { name: 'OSI Model', category: 'Networking' },
  { name: 'Network Troubleshooting', category: 'Networking' },

  // IT Infrastructure
  { name: 'Active Directory', category: 'IT Infrastructure' },
  { name: 'Patch Management', category: 'IT Infrastructure' },
  { name: 'Drive Encryption', category: 'IT Infrastructure' },
  { name: 'Secure Data Disposal', category: 'IT Infrastructure' },
  { name: 'Workstation Deployment', category: 'IT Infrastructure' },
  {
    name: 'Help Desk Support',
    category: 'IT Infrastructure',
    aliases: ['Help Desk', 'Hardware & Software Support'],
  },
  { name: 'Google Workspace', category: 'IT Infrastructure' },
  { name: 'Microsoft 365', category: 'IT Infrastructure' },
  { name: 'Technical Documentation', category: 'IT Infrastructure' },

  // Artificial Intelligence
  {
    name: 'Large Language Models',
    category: 'Artificial Intelligence',
    projects: ['course-copilot', 'qna-application'],
  },
  {
    name: 'Retrieval-Augmented Generation',
    category: 'Artificial Intelligence',
    projects: ['qna-application'],
  },
  {
    name: 'AI Agents',
    category: 'Artificial Intelligence',
    projects: ['course-copilot'],
  },
  { name: 'Prompt Engineering', category: 'Artificial Intelligence' },
  { name: 'MCP', category: 'Artificial Intelligence' },
  { name: 'Ollama', category: 'Artificial Intelligence' },
  {
    name: 'Gemini',
    category: 'Artificial Intelligence',
    aliases: ['Gemini (Vertex AI)'],
  },
  {
    name: 'Claude Code',
    category: 'Artificial Intelligence',
  },
]
