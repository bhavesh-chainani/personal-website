import Image from 'next/image'
import { education } from '@/lib/content'

export default function About() {
  return (
    <section id="about" className="wrap bio" aria-labelledby="about-title" data-enter>
      <div className="portrait">
        <Image src="/assets/profile.png" width={408} height={514} alt="Bhavesh Chainani" />
      </div>
      <div className="bio-heading">
        <p className="eyebrow">About me</p>
        <h2 id="about-title">
          Engineer by training. <span>Problem solver by instinct.</span>
        </h2>
      </div>
      <p className="intro">
        I’m Bhavesh, a Singapore-based Forward Deployed Engineer specialising in AI. I’m equally
        comfortable leading customer workshops, explaining architecture decisions to business
        leaders and debugging real-time systems in production.
      </p>
      <ul className="schools" aria-label="Education">
        {education.map((item) => (
          <li key={item.school}>
            <strong>{item.school}</strong>
            <span>{item.degree}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
