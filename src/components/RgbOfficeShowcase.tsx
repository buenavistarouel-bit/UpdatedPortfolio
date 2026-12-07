import { useState } from 'react'
import { ArrowSquareOut, UsersThree, ChatCircleDots, Timer, Play } from '@/components/slab'
import type { Icon } from '@/components/slab'

/**
 * The Showcase flagship: RGB DIGITALS Office. Reuses the Flagship styles,
 * but the window holds the real app (its public demo mode, served from
 * public/rgb-office/) instead of a hand-built mock.
 */

const DEMO_SRC = '/rgb-office/index.html?demo'

const POINTS: { id: string; label: string; caption: string; Icon: Icon }[] = [
  {
    id: 'office',
    label: 'The office',
    caption: 'Seven AI agents, each with a desk and a role: strategist, builder, designers, researcher, marketer and coder.',
    Icon: UsersThree,
  },
  {
    id: 'tasks',
    label: 'Give a task',
    caption: 'Click an agent, type a task and watch it work. Each agent runs as its own headless Claude Code process, streamed live to the browser.',
    Icon: ChatCircleDots,
  },
  {
    id: 'limits',
    label: 'Cost limits',
    caption: 'Built-in limits keep it cheap: Sonnet at low effort, a $0.50 cap per task and at most three agents working at once.',
    Icon: Timer,
  },
  {
    id: 'demo',
    label: 'Demo mode',
    caption: 'This window is the public demo. It plays sample tasks with no AI calls; the real agents only run on my PC.',
    Icon: Play,
  },
]

export default function RgbOfficeShowcase() {
  const [active, setActive] = useState(0)

  return (
    <aside className="flagship" aria-labelledby="flagship-heading">
      <header className="flagship__header">
        <span className="flagship__eyebrow">Flagship build</span>
        <h3 className="flagship__title" id="flagship-heading">
          RGB DIGITALS Office
        </h3>
        <p className="flagship__desc">
          A virtual office where every team member is an AI agent. I give a task, the right agent
          picks it up and I watch the work happen live. Built with Claude Code on plain Node.js,
          with zero npm packages.
        </p>
        <a className="flagship__cta" href={DEMO_SRC} target="_blank" rel="noopener noreferrer">
          Open product
          <ArrowSquareOut weight="bold" size={16} aria-hidden="true" />
        </a>
      </header>

      <div className="flagship__showcase">
        <div className="flagship__device">
          <div className="flagship__device-bar" aria-hidden="true">
            <span className="flagship__dot flagship__dot--red" />
            <span className="flagship__dot flagship__dot--amber" />
            <span className="flagship__dot flagship__dot--green" />
            <span className="flagship__device-url">
              <span className="flagship__device-url-host">rgb-digitals</span>
              <span className="flagship__device-url-path">/office</span>
            </span>
          </div>
          <div className="flagship__device-screen">
            <iframe
              className="flagship__frame"
              src={DEMO_SRC}
              title="RGB DIGITALS Office live demo"
              loading="lazy"
            />
            {/* Phones: the app stacks at that width and hides the office, so show a still. */}
            <img className="flagship__shot" src="/rgb-office/preview.jpeg" alt="RGB DIGITALS Office with seven AI agents at their desks" />
          </div>
        </div>

        <div className="flagship__panel">
          <div className="flagship__tabs" role="tablist" aria-label="What it does">
            {POINTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`flagship__tab${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="flagship__tab-icon" aria-hidden="true">
                  <p.Icon size={16} weight="bold" />
                </span>
                <span>{p.label}</span>
              </button>
            ))}
          </div>
          <p className="flagship__caption" key={POINTS[active].id}>
            {POINTS[active].caption}
          </p>
        </div>
      </div>
    </aside>
  )
}
