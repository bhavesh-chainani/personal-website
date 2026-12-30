import Image from 'next/image'
import { education } from '@/lib/content'

export default function About() {
  return (
    <section id="about" className="wrap chapter bio" data-enter>
      <div className="portrait">
        <Image src="/assets/profile.png" width={408} height={514} alt="Bhavesh Chainani" />
      </div>
      <div>
        <p className="eyebrow">About me</p>
        <h2>I’m Bhavesh.</h2>
        <p className="intro">
          I like working on both sides of a technical decision. I can walk a customer through the
          trade-offs, then sit down with their engineers and build the system we agreed on.
        </p>
        <div className="schools">
          {education.map((item) => (
            <div key={item.school}>
              <strong>{item.school}</strong>
              <span>{item.degree}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
