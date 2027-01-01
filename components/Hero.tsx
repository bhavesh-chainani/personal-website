import { ArrowDown, ArrowDownRight, MapPin } from 'lucide-react'
import { profile } from '@/lib/content'
import Sculpture from './Sculpture'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="role">
            <i /> {profile.focus}
          </p>
          <h1>
            From first call
            <br />
            to <span>production.</span>
          </h1>
          <p className="lede">
            I lead discovery with enterprise customers, design the architecture and work with their
            teams to build and deploy AI systems on Azure and AWS.
          </p>
          <div className="actions">
            <a className="pill" href="#call-assistant">
              Try the call demo <ArrowDownRight size={18} />
            </a>
            <a className="quiet-link" href="#meridian">
              Assemble a watch <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <Sculpture />
        <div className="hero-base">
          <span>
            <MapPin size={16} /> {profile.location}
          </span>
          <a href="#about">
            <ArrowDown size={16} /> Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}
