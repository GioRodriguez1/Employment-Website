import type { Certification } from '@/types/certification'

export const certifications: Certification[] = [
  {
    name: 'IT Essentials',
    issuer: 'Cisco Networking Academy',
    status: 'earned',
    skills: ['TCP/IP', 'OSI Model', 'Network Troubleshooting'],
  },
  {
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    status: 'in-progress',
  },
]
