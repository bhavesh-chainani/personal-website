'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { profile } from '@/lib/content'

const links = ['About', 'Experience', 'Work', 'Expertise']

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [open])

  return (
    <header
      className="site-head"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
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
          {links.map((label) => (
            <a key={label} href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}>
              {label}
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
