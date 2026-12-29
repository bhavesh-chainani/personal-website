export const profile = {
  name: 'Bhavesh Chainani',
  email: 'hello@bhaveshc.com',
  linkedin: 'https://www.linkedin.com/in/bhaveshchainani',
  github: 'https://github.com/bhavesh-chainani',
  location: 'Singapore',
}

export interface Company {
  name: string
  location: string
  years: string
  scope: string
  roles: { title: string; period: string }[]
}

export const companies: Company[] = [
  {
    name: 'PwC (AI Hub)',
    location: 'Singapore, SG',
    years: '2025 — Now',
    scope:
      'I lead discovery with enterprise clients and work with their teams to design and deploy AI systems on Azure and AWS.',
    roles: [
      { title: 'Data Scientist, Manager', period: 'Jul 2026 – Present' },
      { title: 'Data Scientist, Assistant Manager', period: 'Apr 2025 – Jun 2026' },
    ],
  },
  {
    name: 'Johnson & Johnson',
    location: 'Singapore, SG',
    years: '2023 — 2025',
    scope:
      'I led a cross-functional team delivering an AI recommendation platform across global product lines.',
    roles: [{ title: 'Senior Data Scientist', period: 'Apr 2023 – Mar 2025' }],
  },
  {
    name: 'BNP Paribas',
    location: 'Singapore, SG',
    years: '2021 — 2023',
    scope:
      'I built systems that used behavioural analytics to detect fraud and computer vision to monitor safety.',
    roles: [{ title: 'Data Scientist', period: 'Oct 2021 – Mar 2023' }],
  },
]

export const education = [
  {
    school: 'Georgia Institute of Technology',
    location: 'Atlanta, GA',
    degree: 'M.S. Computer Science — AI Specialization',
  },
  {
    school: 'National University of Singapore',
    location: 'Singapore, SG',
    degree: 'B.Sc. (Honors) Data Science and Analytics · Minor in Economics',
  },
]
