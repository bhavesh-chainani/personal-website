'use client'

import { useState, type CSSProperties } from 'react'
import { Check } from 'lucide-react'

const finishes = [
  { name: 'Lagoon', color: '#076662', glow: '#91dbce' },
  { name: 'Midnight', color: '#243e76', glow: '#a0baef' },
  { name: 'Bordeaux', color: '#85354b', glow: '#eebac1' },
]

function WatchFace() {
  return (
    <svg
      viewBox="-210 -290 420 580"
      role="img"
      aria-label="Concept illustration of an automatic wristwatch"
    >
      <defs>
        <linearGradient id="bvsteel" x1="0" y1="0" x2=".93" y2=".55">
          <stop stopColor="#56585b" />
          <stop offset=".16" stopColor="#fcfcff" />
          <stop offset=".28" stopColor="#949898" />
          <stop offset=".46" stopColor="#45474e" />
          <stop offset=".55" stopColor="#b4b9bd" />
          <stop offset=".75" stopColor="#fcffff" />
          <stop offset=".83" stopColor="#828282" />
          <stop offset="1" stopColor="#27292c" />
        </linearGradient>
        <linearGradient id="bvl" x2="0" y2="1">
          <stop stopColor="#52565a" />
          <stop offset=".09" stopColor="#fafcfd" />
          <stop offset=".2" stopColor="#dee2e3" />
          <stop offset=".76" stopColor="#9b9fa2" />
          <stop offset=".95" stopColor="#717678" />
          <stop offset="1" stopColor="#343437" />
        </linearGradient>
        <radialGradient id="bvdepth">
          <stop stopColor="#fff" stopOpacity=".11" />
          <stop offset=".77" stopColor="#fff" stopOpacity="0" />
          <stop offset=".96" stopOpacity=".17" />
          <stop offset="1" stopOpacity=".85" />
        </radialGradient>
        <pattern id="bvband" width="160" height="34" x="-80" y="0" patternUnits="userSpaceOnUse">
          <rect width="160" height="34" fill="#21242a" />
          <rect width="160" height="33" rx="5" fill="url(#bvl)" />
          <rect
            x="47"
            y="0"
            width="66"
            height="34"
            rx="5"
            fill="url(#bvsteel)"
            stroke="#444"
            strokeWidth="1"
          />
          <rect x="52" y="1" width="56" height="32" rx="3" fill="url(#bvl)" />
        </pattern>
      </defs>
      <rect x="-80" y="-290" width="160" height="580" fill="url(#bvband)" />
      <path
        d="M-80 -153H80L84 -198L99 -194Q102 -141 147 -99V99Q102 141 99 194L84 198L80 153H-80L-84 198L-99 194Q-102 141 -147 99V-99Q-102 -141 -99 -194L-84 -198Z"
        fill="url(#bvsteel)"
        stroke="#585d60"
        strokeWidth="2"
      />
      <rect x="154" y="-20" width="27" height="40" rx="6" fill="url(#bvl)" stroke="#555" />
      <g stroke="#31343b" strokeWidth="1.7">
        <path d="M166 -19V19M170 -19V19M174 -19V19M178 -18V18" />
      </g>
      <circle r="167" fill="url(#bvsteel)" stroke="#707378" strokeWidth="2" />
      <circle r="160" fill="url(#bvl)" stroke="#f4f4f4" />
      <circle r="154" fill="url(#bvsteel)" stroke="#4b4d55" strokeWidth="2" />
      <circle r="145" fill="var(--dial)" stroke="#e0e6e8" strokeWidth="2" />
      <g>
        {Array.from({ length: 180 }, (_, i) => {
          const shade = Math.cos((i * Math.PI) / 45 + 1)
          return (
            <path
              key={i}
              d="M0 0L-2.6 -144H2.6Z"
              transform={'rotate(' + i * 2 + ')'}
              fill={shade > 0 ? 'white' : 'black'}
              opacity={Math.round(Math.abs(shade) * 25 + (i % 3) * 3) / 100}
            />
          )
        })}
      </g>
      <circle r="145" fill="url(#bvdepth)" />
      <g>
        {Array.from({ length: 60 }, (_, i) => (
          <g key={i} transform={'rotate(' + i * 6 + ')'}>
            {i % 5 === 0 ? (
              <>
                <rect x="-4" y="-138" width="8" height="24" rx="1" fill="url(#bvsteel)" />
                <rect x="-2" y="-136" width="4" height="20" fill="white" />
              </>
            ) : (
              <rect x="-.75" y="-138" width="1.5" height="6" fill="white" />
            )}
          </g>
        ))}
      </g>
      <g textAnchor="middle" fill="#fff" fontFamily="Georgia,serif">
        <text y="-53" fontSize="15" letterSpacing="3">
          MERIDIAN
        </text>
        <text y="70" fontSize="9" letterSpacing="2">
          AUTOMATIC
        </text>
      </g>
      <g stroke="#242627" strokeWidth="1.3" fill="url(#bvsteel)">
        <path d="M-5 12L-8 -75L0 -89L8 -75L5 12Z" transform="rotate(-57)" />
        <path d="M-4 12L-5 -111L0 -127L5 -111L4 12Z" transform="rotate(54)" />
      </g>
      <path d="M0 -78V0L0 -110" stroke="#fff" strokeWidth="3" transform="rotate(54)" />
      <path d="M0 -72V0" stroke="#fff" strokeWidth="5" transform="rotate(-57)" />
      <path d="M0 -125V33" stroke="#ffae78" strokeWidth="1.8" transform="rotate(150)" />
      <circle r="7" fill="url(#bvsteel)" stroke="#292b2a" />
      <circle r="3" fill="#222" />
    </svg>
  )
}

export default function WatchStudio() {
  const [selected, setSelected] = useState(0)
  const finish = finishes[selected]
  return (
    <div className="studio" style={{ '--dial': finish.color, '--glow': finish.glow } as CSSProperties}>
      <WatchFace />
      <div className="swatches" role="group" aria-label="Watch dial colour">
        {finishes.map((option, i) => (
          <button
            key={option.name}
            aria-label={option.name}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span style={{ background: option.color }}>{i === selected && <Check size={16} />}</span>
          </button>
        ))}
        <span aria-live="polite">{finish.name}</span>
      </div>
    </div>
  )
}
