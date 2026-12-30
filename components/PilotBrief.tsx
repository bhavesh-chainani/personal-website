'use client'

import { useEffect, useRef } from 'react'
import { Plus, Printer } from 'lucide-react'
import { profile } from '@/lib/content'

export default function PilotBrief() {
  const brief = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const open = () => {
      if (brief.current) brief.current.open = true
    }
    const check = () => {
      if (location.hash === '#pilot-brief') open()
    }
    let wasOpen = false
    const beforePrint = () => {
      wasOpen = !!brief.current?.open
      open()
    }
    const afterPrint = () => {
      if (brief.current) brief.current.open = wasOpen
    }
    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', afterPrint)
    const link = document.querySelector('a[href="#pilot-brief"]')
    check()
    link?.addEventListener('click', open)
    window.addEventListener('hashchange', check)
    return () => {
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', afterPrint)
      link?.removeEventListener('click', open)
      window.removeEventListener('hashchange', check)
    }
  }, [])
  return (
    <details id="pilot-brief" className="pilot" ref={brief}>
      <summary>
        Read the pilot brief <Plus aria-hidden="true" size={21} />
      </summary>
      <section className="brief" aria-labelledby="brief-title">
        <div className="brief-top">
          <p className="eyebrow">Voice Intelligence Assistant · Proposed pilot</p>
          <button className="quiet-link" onClick={() => window.print()}>
            <Printer size={17} /> Print brief
          </button>
        </div>
        <h3 id="brief-title">Will staff catch more missed follow-ups?</h3>
        <p className="brief-intro">
          I’d start with a small, supervised trial. Can agents spot an open commitment and act on it
          before the call ends?
        </p>
        <ol>
          <li>
            <h4>Map the current call</h4>
            <p>
              Ask support agents to walk through a return call. How do they find prior promises?
              When is it safe to discuss a case?
            </p>
          </li>
          <li>
            <h4>Compare both workflows</h4>
            <p>
              Have agents try the same fictional calls with and without assistance. Track time to
              the first relevant question, missed tasks and corrections to case notes.
            </p>
          </li>
          <li>
            <h4>Decide what ships</h4>
            <p>
              Stop if the assistant exposes the wrong case. Expand only if agents catch more open
              tasks without extra corrections per call.
            </p>
          </li>
        </ol>
        <div className="handoff">
          <strong>Handoff</strong>
          <p>
            The support lead owns the identity checklist. Engineering turns each failed scenario
            into a test. Together they decide whether to run a wider pilot.
          </p>
        </div>
        <p className="print-credit">
          {profile.name} · {profile.email} · bhaveshc.com/#call-assistant
        </p>
      </section>
    </details>
  )
}
