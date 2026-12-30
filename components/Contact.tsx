import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/content'
import CopyEmail from './CopyEmail'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div data-enter className="wrap">
        <p className="role">
          <i /> {profile.location} · Open to opportunities
        </p>
        <h2>
          Let’s <span>talk.</span>
        </h2>
        <p className="role-fit">
          I’m looking for <strong>Solutions Engineer</strong> and{' '}
          <strong>Solutions Architect</strong> roles. I’m also interested in Forward Deployed
          Engineer and GTM Engineer roles where I can work directly with customers and stay hands-on
          through production rollout.
        </p>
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
