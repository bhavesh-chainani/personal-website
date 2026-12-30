import { MapPin } from 'lucide-react'
import { experience, profile } from '@/lib/content'

export default function Experience() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="experience-heading" data-enter>
          <h2 id="experience-title">
            Experience<span>.</span>
          </h2>
          <span>
            <MapPin size={16} aria-hidden="true" /> {profile.location}
          </span>
        </div>
        {experience.map(({ company, roles, scope }) => (
          <article key={company} data-enter>
            <h3>{company}</h3>
            <ol className="positions">
              {roles.map(({ title, period }) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <span>{period}</span>
                </li>
              ))}
            </ol>
            <p>{scope}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
