import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/content'
import CopyEmail from './CopyEmail'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div data-enter className="wrap">
        <p className="role">
          <i /> Open to AI Forward Deployed Engineer roles
        </p>
        <h2>
          Let’s <span>talk.</span>
        </h2>
        <CopyEmail />
        <div className="social">
          <a className="quiet-link" href={profile.linkedin}>
            LinkedIn <ArrowUpRight size={18} />
          </a>
          <a className="quiet-link" href={profile.github}>
            GitHub <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
