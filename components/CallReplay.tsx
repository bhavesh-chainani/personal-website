'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, AudioLines, Sparkles } from 'lucide-react'

const turns = [
  {
    quote: 'I’m Sam Lee. I called last week.',
    state: 'Possible match',
    suggestion: 'Ask for the email or phone number on file before discussing a case.',
    reason: 'Two records share this name. Both case histories stay hidden.',
  },
  {
    quote: 'I used sam@example.com.',
    state: 'Record matched',
    suggestion: 'Check whether the promised callback happened. Confirm identity before sharing details.',
    reason: 'Case note 042 · Staff planned to call Sam back on Tuesday.',
  },
  {
    quote: 'Nobody called me back.',
    state: 'Draft for review',
    suggestion: 'Sam reports a missed callback. Confirm a new time and assign a follow-up.',
    reason: 'Staff can edit the draft before saving. This replay writes nothing.',
  },
]

export default function CallReplay() {
  const [step, setStep] = useState(0)
  const turn = turns[step]
  const last = step === turns.length - 1
  return (
    <div className="replay">
      <div className="replay-head">
        <AudioLines aria-hidden="true" /> Synthetic call{' '}
        <span>
          {step + 1} / {turns.length}
        </span>
      </div>
      <div className="wave" aria-hidden="true">
        {Array.from({ length: 76 }, (_, i) => (
          <i
            key={i}
            className={i < ((step + 1) * 76) / 3 ? 'played' : ''}
            style={{
              height: Math.round(10 + 87 * Math.abs(Math.sin(i * 4.5) * Math.cos(i * 0.26))) + '%',
            }}
          />
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div key={step} className="turn">
          <blockquote>“{turn.quote}”</blockquote>
          <div className="suggestion">
            <strong>
              <Sparkles size={16} /> {turn.state}
            </strong>
            <p>{turn.suggestion}</p>
          </div>
          <p className="reason">{turn.reason}</p>
        </div>
      </div>
      <div className="controls">
        <button
          aria-label="Previous turn"
          className="round"
          disabled={!step}
          onClick={() => setStep(step - 1)}
        >
          <ArrowLeft size={18} />
        </button>
        <button className="pill" onClick={() => setStep(last ? 0 : step + 1)}>
          {last ? 'Replay' : step ? 'Next turn' : 'Add email'}{' '}
          {last ? <RotateCcw size={16} /> : <ArrowRight size={18} />}
        </button>
      </div>
    </div>
  )
}
