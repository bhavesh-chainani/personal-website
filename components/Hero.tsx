import { ArrowDown, ArrowDownRight, MapPin } from 'lucide-react'
import Sculpture from './Sculpture'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="role">
            <i /> AI Forward Deployed Engineer
          </p>
          <h1>
            From first call
            <br />
            to <span>production.</span>
          </h1>
          <p className="lede">
            I build AI systems alongside the people who use them. Currently at PwC’s AI Hub in Singapore.
          </p>
          <div className="actions">
            <a className="pill" href="#work">
              Explore my work <ArrowDownRight size={19} />
            </a>
            <a className="quiet-link" href="#about">
              About me <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <Sculpture />
        <div className="hero-base">
          <span>
            <MapPin size={16} /> Singapore
          </span>
          <a href="#about">
            <ArrowDown size={16} /> Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}
