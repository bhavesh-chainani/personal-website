'use client'

import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  AudioLines,
  Sparkles,
  FileText,
  ChevronDown,
} from 'lucide-react'

const dates = ['Tuesday, 12 Jan', 'Wednesday, 13 Jan', 'Thursday, 14 Jan']
const audiences = ['Operations', 'Engineering'] as const
const opening = 'I’ve just lost my job. What should I do?'
const turns = [
  {
    quote: opening,
    label: 'Suggested next question',
    reply: 'I’m sorry to hear that. When was your last day?',
    action: 'Show Sarah’s history',
    Operations:
      'Without her case notes, the agent starts with the date. See how one open task changes the conversation.',
    Engineering:
      'The live app looks up a spoken phone number or email. Waiting briefly for the result can prevent a generic first prompt.',
  },
  {
    quote: opening,
    label: 'Updated question',
    reply: 'Last time we spoke, you were waiting for HR. Did they reply before you lost your job?',
    action: 'Next turn',
    Operations:
      'Sarah can pick up where she left off. The agent checks on an overdue task while learning about the new issue.',
    Engineering:
      'The app combines the transcript, matched record and service guide. If the match changes, it regenerates the suggestion.',
  },
  {
    quote: (
      <>
        HR never replied. <mark>Two weeks after I complained</mark>, I lost my job. I’ve got{' '}
        <mark>the letter</mark>.
      </>
    ),
    label: 'Connect the two events',
    reply: 'Can we check the dates on your original complaint and the letter together?',
    action: 'Review follow-up',
    Operations:
      'The dates help the agent understand the sequence without assuming why Sarah lost her job.',
    Engineering:
      'The call adds a new event to the earlier case. Guidance streams back with a reference to the record the agent can check.',
  },
  {
    quote: 'I’ll send the documents today. When will you call me back?',
    label: 'Draft for staff review',
    reply: '',
    action: 'Preview next call',
    Operations:
      'Agree on a date before ending the call. Sarah knows what to send and the team knows when to follow up.',
    Engineering:
      'The wrap-up includes a case note, owners, a date and a message. In the full app, staff review the draft before saving.',
  },
  {
    quote: 'Hi, it’s Sarah. I’m following up on those documents.',
    label: 'Suggested next question',
    reply: 'Let me check what came through. Did you send the letter and payslips together?',
    action: 'Replay',
    Operations:
      'The next agent can see the team’s commitment, even if someone else took the first call.',
    Engineering:
      'The full app retrieves the reviewed update on the next call. This fictional replay keeps your edits in memory and sends nothing.',
  },
]

export default function CallReplay() {
  const replay = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [history, setHistory] = useState(true)
  const [date, setDate] = useState(dates[0])
  const [audience, setAudience] = useState<(typeof audiences)[number]>('Operations')
  const current = turns[step]
  const turn = step === 1 && !history ? turns[0] : current
  const last = step === turns.length - 1
  function go(next: number) {
    setHistory(true)
    if (next === 0) setDate(dates[0])
    setStep(next)
    const card = replay.current
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' })
  }
  return (
    <div className="replay" id="call-assistant" ref={replay}>
      <p className="replay-title">
        Voice Intelligence Assistant
        <span>I built this to help staff use prior cases during a live call.</span>
      </p>
      <div className="replay-head">
        <AudioLines aria-hidden="true" size={20} /> Fictional call
        <span>
          {step + 1} / {turns.length}
        </span>
      </div>
      <div className="wave" aria-hidden="true">
        {Array.from({ length: 76 }, (_, i) => (
          <i
            key={i}
            className={i < ((step + 1) * 76) / turns.length ? 'played' : ''}
            style={{
              height: Math.round(10 + 87 * Math.abs(Math.sin(i * 4.5) * Math.cos(i * 0.26))) + '%',
            }}
          />
        ))}
      </div>
      <div className="turn">
        <p className="caller">Sarah · {last ? 'Return call' : 'Contact matched'}</p>
        <blockquote aria-live="polite">“{turn.quote}”</blockquote>
        {step === 1 && (
          <p className="case-hint">
            Compare the two views. The live assistant retrieves history automatically.
          </p>
        )}
        {step === 1 && (
          <div className="audiences context-toggle" role="group" aria-label="Compare the same call">
            {['Without history', 'With history'].map((label, i) => (
              <button key={label} aria-pressed={history === !!i} onClick={() => setHistory(!!i)}>
                {label}
              </button>
            ))}
          </div>
        )}
        {step > 0 && step < 3 && history && (
          <div className="case-file">
            <details>
              <summary>
                <FileText size={16} /> Case 03522 · Pay complaint <ChevronDown size={16} />
              </summary>
              <p>
                Five weeks ago Sarah reported missing pay and said she was waiting for HR to
                respond.
              </p>
            </details>
            <p>
              <strong>Overdue</strong> · HR email and payslips
            </p>
          </div>
        )}
        {last && (
          <p className="commitment">Case 03522 · Review documents and call Sarah on {date}.</p>
        )}
        <div className="suggestion" aria-live="polite" aria-atomic="true">
          <strong key={turn.label}>
            <Sparkles size={16} aria-hidden="true" />
            {turn.label}
          </strong>
          {step === 3 ? (
            <div className="draft">
              <p>
                <b>Case 03522</b> · Job loss reported after a pay complaint.
              </p>
              <label>
                Team callback
                <select value={date} onChange={(e) => setDate(e.target.value)}>
                  {dates.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              <p>
                “Sarah, please send the HR email, payslips and letter. We’ll review them and call
                you on <mark>{date}</mark>.”
              </p>
            </div>
          ) : (
            <p>“{turn.reply}”</p>
          )}
        </div>
      </div>
      <div className="controls">
        <button
          aria-label="Previous turn"
          className="round"
          disabled={!step}
          onClick={() => go(step - 1)}
        >
          <ArrowLeft size={18} />
        </button>
        <button className="pill" onClick={() => go(last ? 0 : step + 1)}>
          {current.action}
          {last ? <RotateCcw size={16} /> : <ArrowRight size={18} />}
        </button>
      </div>
      <div className="explanation">
        <fieldset>
          <legend>How I’d explain this to</legend>
          <div className="audiences">
            {audiences.map((label) => (
              <label key={label}>
                <input
                  type="radio"
                  name="audience"
                  value={label}
                  checked={audience === label}
                  onChange={() => setAudience(label)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="reason" aria-live="polite">
          {turn[audience]}
        </p>
      </div>
    </div>
  )
}
