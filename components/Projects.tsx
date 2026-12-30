import { ArrowUpRight, Plus } from 'lucide-react'
import CallReplay from './CallReplay'
import PilotBrief from './PilotBrief'
import WatchStudio from './WatchStudio'
import { profile } from '@/lib/content'

const voice = {
  name: 'Voice Intelligence Assistant',
  slug: 'realtime-conversation-intelligence',
  stack: ['FastAPI', 'Next.js', 'AssemblyAI', 'Nemotron', 'PostgreSQL'],
  decisions: [
    [
      'Align speech with speaker changes',
      'I built a WebSocket relay that sends the same audio to AssemblyAI and Nemotron. Aligning word timestamps with speaker changes separates the agent’s questions from the caller’s answers.',
      'Audio relay',
      'backend/stt_relay.py',
    ],
    [
      'Handle a changing match',
      'I run contact extraction and suggestion generation in parallel. If a corrected email points to another record, the backend regenerates the suggestion using that caller’s history and the service guide.',
      'Suggestion logic',
      'backend/orchestrator.py',
    ],
    [
      'Deploy the voice backend',
      'I automated deployment to an AWS GPU instance. The script waits for the speaker model to load before reporting success. An idle timer shuts the instance down between demos.',
      'Deployment script',
      'scripts/gpu.sh',
    ],
  ],
}

const watch = {
  name: 'Meridian Watch Assembler',
  slug: 'watch-assembler',
  stack: ['TypeScript', 'Canvas', 'Next.js', 'OpenAI'],
  decisions: [
    [
      'Keep each part editable',
      'I map requests to changes in a structured design. The full studio generates dial artwork separately so a strap change leaves the artwork intact. This preview uses a preset request.',
      'Prompt handling',
      'lib/prompt.ts',
    ],
    [
      'Link movement and calendar',
      'I made the movement the source of truth for the calendar. In the full studio, asking for a weekday selects the NH36. Switching to an NH38 removes the calendar window.',
      'Movement rules',
      'lib/design.ts',
    ],
    [
      'Align supplier photos',
      'I estimate the dial rim and hand shaft from a supplier photo, correct for tilt and flag uncertain fits for review. Users can pin the listing to a parts list and check physical dimensions before buying.',
      'Dial fitting',
      'lib/dial-fit.ts',
    ],
  ],
}

function BuildNotes({ project }: { project: typeof voice }) {
  return (
    <div className="build-notes">
      <details>
        <summary>
          How I built it <Plus aria-hidden="true" size={21} />
        </summary>
        <div className="decisions">
          {project.decisions.map(([title, body, label, file]) => (
            <div key={title}>
              <h4>{title}</h4>
              <p>{body}</p>
              <a
                className="quiet-link"
                href={profile.github + '/' + project.slug + '/blob/main/' + file}
              >
                {label} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

        <ul className="stack">
          {project.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </details>
      <a
        className="quiet-link"
        href={profile.github + '/' + project.slug}
        aria-label={project.name + ' on GitHub'}
      >
        View on GitHub <ArrowUpRight size={17} />
      </a>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="work chapter" id="work" aria-label="Independent projects">
      <div className="wrap">
        <nav className="project-index" aria-label="Interactive projects">
          <a href="#call-assistant">
            01 <span>Call assistant</span>
          </a>
          <a href="#meridian">
            02 <span>Watch assembler</span>
          </a>
        </nav>
        <article className="project">
          <div className="project-copy" data-enter>
            <p className="eyebrow">01 / Real-time guidance</p>
            <h2>{voice.name}</h2>
            <h3>What would you ask Sarah next?</h3>
            <p>
              I built a real-time AI assistant that uses a caller’s case history to suggest what to
              ask next. It drafts the follow-up for staff to review.
            </p>
            <p>
              The challenge was keeping up with the conversation. I stream guidance after each turn
              and replace stale suggestions when new details change the case match.
            </p>
          </div>
          <CallReplay />
        </article>
        <BuildNotes project={voice} />
        <PilotBrief />
        <article id="meridian" className="watch-project">
          <div className="project-copy" data-enter>
            <div>
              <p className="eyebrow">02 / Interactive design</p>
              <h2>{watch.name}</h2>
            </div>
            <p>
              I built a watch assembler that turns a plain-language request into edits to six
              components. AI interprets the request. My rules enforce calendar compatibility, and a
              Canvas renderer draws the watch in real time.
            </p>
          </div>
          <WatchStudio />
          <BuildNotes project={watch} />
        </article>
      </div>
    </section>
  )
}
