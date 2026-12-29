import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/content'

const areas = [
  [
    'Client delivery',
    'Discovery workshops, cloud architecture and rollout on Azure and AWS',
    '#experience',
  ],
  ['Applied AI', 'Speaker attribution, case retrieval and contextual suggestions', '#call-assistant'],
  ['Product engineering', 'TypeScript, Next.js, image generation and editable rendering', '#meridian'],
  [
    'Data infrastructure',
    'Airflow, Kafka, Spark and Cassandra in a containerised pipeline',
    profile.github + '/realtime-data-streaming',
  ],
]

export default function Proficiencies() {
  return (
    <section id="expertise" className="wrap chapter expertise">
      <p className="eyebrow">Expertise</p>
      <h2 data-enter>How I work.</h2>
      <ul>
        {areas.map(([area, skills, href]) => (
          <li key={area}>
            <a href={href}>
              <strong>{area}</strong>
              <span>{skills}</span>
              <ArrowUpRight />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
