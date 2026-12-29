import { ArrowUpRight, Plus } from 'lucide-react'
import CallReplay from './CallReplay'
import WatchStudio from './WatchStudio'
import { profile } from '@/lib/content'

const cases = [
  {
    id: 'call-assistant',
    name: 'Conversation intelligence',
    question: 'When should an AI assistant stay quiet?',
    description:
      'I built a call assistant that listens for context, finds prior cases and suggests what staff could ask next. Step through a fictional call to see why a name alone isn’t enough.',
    slug: 'realtime-conversation-intelligence',
    stack: ['FastAPI', 'Next.js', 'AssemblyAI', 'Nemotron', 'PostgreSQL'],
    decisions: [
      [
        'Listen in parallel',
        'A WebSocket relay sends the audio to AssemblyAI for words and Nemotron for speaker labels. The backend combines them into staff and caller turns.',
      ],
      [
        'Check the evidence',
        'A phone number or email can locate a record. A name alone prompts a follow-up. Matching a record and authenticating a person are separate decisions.',
      ],
      [
        'Keep staff in control',
        'The assistant uses the conversation and case history to suggest a next step. At the end of the call, staff review the draft before it goes into the case system.',
      ],
    ],
  },
  {
    id: 'meridian',
    name: 'Meridian Watch Studio',
    question: 'A dial you can design in words.',
    description:
      'I built a watch configurator that combines generated artwork with editable parts. Try three dial finishes in this miniature preview.',
    slug: 'watch-assembler',
    stack: ['TypeScript', 'Canvas', 'Next.js', 'OpenAI'],
    decisions: [
      [
        'Separate the layers',
        'The studio fits a generated dial under independent hands and a calendar. You can change a strap, colour or movement without regenerating the whole watch.',
      ],
      [
        'Respect the mechanism',
        'Movement choices constrain the calendar. An NH35 can show a date, an NH36 adds the day and an NH38 keeps the dial clear.',
      ],
      [
        'Plan for failure',
        'Local finishes work without a model connection. If generation fails, the existing build stays intact. A visual preview still needs a physical fit check.',
      ],
    ],
  },
]

export default function Projects() {
  return (
    <section className="work chapter" id="work">
      <div className="wrap">
        <p className="eyebrow">Independent projects</p>
        <h2 data-enter>Made to try.</h2>
        {cases.map((item, i) => (
          <article id={item.id} className="project" key={item.id}>
            <div className="project-copy" data-enter>
              <p className="project-name">{item.name}</p>
              <h3>{item.question}</h3>
              <p>{item.description}</p>
              <ul className="stack">
                {item.stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <a
                className="quiet-link"
                href={profile.github + '/' + item.slug}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub <ArrowUpRight size={17} />
              </a>
            </div>
            {i === 0 ? <CallReplay /> : <WatchStudio />}
            <details>
              <summary>
                How I built it <Plus size={21} />
              </summary>
              <div className="decisions">
                {item.decisions.map(([title, body]) => (
                  <div key={title}>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                ))}
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  )
}
