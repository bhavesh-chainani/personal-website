import { companies } from '@/lib/content'

export default function Experience() {
  return (
    <section id="experience" className="wrap chapter experience">
      <p className="eyebrow">Experience</p>
      <h2 data-enter>AI in the field.</h2>
      <div className="employers">
        {companies.map((company) => (
          <article data-enter key={company.name}>
            <span className="period">{company.years}</span>
            <h3>{company.name}</h3>
            <p>{company.scope}</p>
            <div className="positions">
              {company.roles.map((role) => (
                <div key={role.title}>
                  <strong>{role.title}</strong>
                  <span>{role.period}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
