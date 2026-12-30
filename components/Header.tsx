'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { profile } from '@/lib/content'

const links = [
  ['Projects', '#work'],
  ['Experience', '#experience'],
  ['Pilot brief', '#pilot-brief'],
  ['About', '#about'],
  ['LinkedIn', profile.linkedin],
  ['Contact', '#contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    const closeOutside = (event: PointerEvent | FocusEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header className="site-head" ref={header}>
      <div className="wrap topbar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32">
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <path
                key={deg}
                d="M16 1v30"
                stroke="currentColor"
                strokeWidth="4.3"
                transform={`rotate(${deg} 16 16)`}
              />
            ))}
          </svg>
          {profile.name}
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-controls="sections"
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="sections" className={open ? 'expanded' : ''} aria-label="Main">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={href === '#contact' ? 'menu-contact' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
              {href === profile.linkedin && <ArrowUpRight aria-hidden="true" size={15} />}
            </a>
          ))}
        </nav>
        <a className="pill outline" href="#contact" onClick={() => setOpen(false)}>
          Get in touch <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  )
}
