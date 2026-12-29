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
          My work starts with a conversation. I sit down with the people doing the job, find out where
          they get stuck and build the software with them.
        </p>
        <p>
          I’ve spent five years working across banking, healthcare and consulting. At PwC, I take
          enterprise AI projects from the first workshop through architecture, implementation and
          adoption.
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
