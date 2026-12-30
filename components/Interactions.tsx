'use client'

import { useEffect } from 'react'

export default function Interactions() {
  useEffect(() => {
    const root = document.documentElement
    const setHeader = () => root.classList.toggle('scrolled', window.scrollY > 24)
    setHeader()
    window.addEventListener('scroll', setHeader, { passive: true })

    // Always ship visible HTML. Animate just once, as each block enters view.
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (!reduced.matches)
          entry.target.animate(
            [
              { opacity: 0.4, transform: 'translateY(24px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' },
          )
      }
    })
    document.querySelectorAll('[data-enter]').forEach((el) => observer.observe(el))

    const buttons = document.querySelectorAll<HTMLElement>('.pill')
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || reduced.matches) return
      const button = e.currentTarget as HTMLElement
      const box = button.getBoundingClientRect()
      const x = (e.clientX - box.left - box.width / 2) * 0.09
      const y = (e.clientY - box.top - box.height / 2) * 0.2
      button.style.translate = `${x}px ${y}px`
    }
    const reset = (e: PointerEvent) => {
      ;(e.currentTarget as HTMLElement).style.translate = ''
    }
    buttons.forEach((button) => {
      button.addEventListener('pointermove', move)
      button.addEventListener('pointerleave', reset)
    })
    return () => {
      window.removeEventListener('scroll', setHeader)
      observer.disconnect()
      buttons.forEach((button) => {
        button.removeEventListener('pointermove', move)
        button.removeEventListener('pointerleave', reset)
      })
    }
  }, [])

  return null
}
