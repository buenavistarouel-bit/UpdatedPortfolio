import type { CSSProperties } from 'react'
import { MapTrifold, Wrench, ChartLineUp, CheckCircle } from '@/components/slab'
import type { Icon } from '@/components/slab'
import Autopilot, { TOOLS } from '@/components/Autopilot'

/**
 * ServicesGrid - the Services view on one glass sheet.
 *
 * Three bands, top to bottom: your three-step method (on a dark plate so it
 * is the first thing the eye lands on), the five services as cards that carry
 * the marks of what each one is built with, and the live automation demo
 * scaled into whatever height is left. Same object language as Home and
 * Projects: the glass, the bento card, plated marks, orange for the index
 * and the accent.
 *
 * Every string below is a PLACEHOLDER. Replace it, or hand this file to your
 * AI assistant and tell it what to put in each spot.
 */

/* ---------- The method ---------- */

type Stage = {
  index: string
  label: string
  body: string
  Icon: Icon
  chips: string[]
}

const STAGES: Stage[] = [
  {
    index: '01',
    label: 'Map',
    body: 'I map where your leads come from and where they get lost, like an SOP.',
    Icon: MapTrifold,
    chips: ['Lead sources', 'Handoffs', 'Gaps'],
  },
  {
    index: '02',
    label: 'Build',
    body: 'Workflows capture, tag and follow up with every lead for you.',
    Icon: Wrench,
    chips: ['Workflows', 'Tags', 'Emails', 'Texts'],
  },
  {
    index: '03',
    label: 'Run',
    body: 'I track the numbers and tune the system so bookings keep coming.',
    Icon: ChartLineUp,
    chips: ['KPIs', 'Pipeline', 'Calendar'],
  },
]

/* ---------- The services ---------- */

// Example tool marks from /public/icons. Swap for the tools you actually use.
const GHL = '/icons/gohighlevel.png'
const REACT = '/icons/ai/react.svg'
const TAILWIND = '/icons/ai/tailwindcss.svg'
const VITE = '/icons/ai/vite.svg'
const CLOUDFLARE = '/icons/ai/cloudflare.svg'
const N8N = '/icons/ai/n8n.svg'
const OPENAI = '/icons/openai.svg'
const GWS = '/icons/googleworkspace.svg'
const SLACK = '/icons/slack.svg'
const CLAUDE_CODE = '/icons/claude-code-logo.png'
const EXPO = '/icons/ai/expo.svg'
const CHROME = '/icons/ai/googlechrome.svg'

type Service = {
  index: string
  title: string
  description: string
  chip: string
  logos: string[]
  bullets: string[]
}

const SERVICES: Service[] = [
  {
    index: '01',
    title: 'AI-assisted Funnels',
    description: 'Landing pages built to turn clicks into booked leads.',
    chip: 'Lead-ready',
    logos: [GHL, REACT, TAILWIND],
    bullets: ['Clear pages with one next step', 'Forms that feed straight into your CRM', 'Built in GHL or as custom code'],
  },
  {
    index: '02',
    title: 'GHL Automation',
    description: 'Follow-up that never forgets a lead.',
    chip: 'Always on',
    logos: [GHL, N8N, OPENAI],
    bullets: ['Texts and emails sent on time', 'Leads tagged and routed automatically', 'Fewer manual tasks for your team'],
  },
  {
    index: '03',
    title: 'CRM Setup',
    description: 'A CRM set up the way your team actually works.',
    chip: 'Team-ready',
    logos: [GHL, GWS, SLACK],
    bullets: ['Pipelines that match your sales stages', 'Clean contacts and clear ownership', 'Simple SOPs so your team adopts it'],
  },
  {
    index: '04',
    title: 'Website',
    description: 'A fast site you own outright.',
    chip: 'Yours to keep',
    logos: [REACT, VITE, CLOUDFLARE],
    bullets: ['Looks right on phone and desktop', 'Hooks into your GHL forms', 'Code you can host anywhere'],
  },
  {
    index: '05',
    title: 'Apps',
    description: 'Small tools that remove a daily headache.',
    chip: 'Built with AI',
    logos: [CLAUDE_CODE, EXPO, CHROME],
    bullets: ['Internal tools for your team', 'Web apps and Chrome extensions', 'Shaped by how support teams work'],
  },
]

/** The tool marks, stacked horizontally on white tiles (same as Projects). */
function Marks({ logos }: { logos: string[] }) {
  return (
    <span className="bento__logos" aria-hidden="true">
      {logos.map((src) => (
        <span key={src} className="bento__logo">
          <img src={src} alt="" width={22} height={22} decoding="async" />
        </span>
      ))}
    </span>
  )
}

/* ---------- The page ---------- */

export default function ServicesGrid() {
  return (
    <section className="pgrid sgrid" aria-labelledby="services-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Services</span>
        <h1 className="pgrid__title" id="services-title">
          Automations, CRMs and pages that keep leads moving.
        </h1>
        <p className="pgrid__lede">
          Built by someone who ran support teams for 10+ years.
        </p>
      </header>

      <div className="home__glass sgrid__glass">
        {/* One dark plate, the headline on the left, the three stages wired
            in order on the right with a signal running them. */}
        <div className="sgrid__method" aria-labelledby="method-title">
          <div className="sgrid__method-copy">
            <span className="sgrid__method-eyebrow">My method</span>
            <h2 className="sgrid__method-title" id="method-title">
              Map. Build. Run.
              <br />
              <span>How I ran teams, now for your leads.</span>
            </h2>
            <p className="sgrid__method-sub">
              Ten years of SOPs and KPIs, now running your follow-up.
            </p>
          </div>

          <ol className="sgrid__stages" role="list">
            {STAGES.map((s, i) => {
              const StageIcon = s.Icon
              return (
                <li key={s.index} className="sgrid__stage" style={{ '--i': i } as CSSProperties}>
                  <span className="sgrid__stage-ghost" aria-hidden="true">{s.index}</span>
                  <span className="sgrid__stage-icon" aria-hidden="true">
                    <StageIcon size={22} weight="duotone" />
                  </span>
                  <h3 className="sgrid__stage-label">{s.label}.</h3>
                  <p className="sgrid__stage-body">{s.body}</p>
                  <ul className="sgrid__stage-chips" role="list" aria-label={`${s.label} touches`}>
                    {s.chips.map((c) => (
                      <li key={c} className="sgrid__stage-chip">{c}</li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Five cards, each carrying the marks of what it is built with. */}
        <div className="sgrid__offers">
          <div className="sgrid__offers-head">
            <h2 className="sgrid__offers-title">Pick what you need.</h2>
            <p className="sgrid__offers-sub">One service or a full setup.</p>
          </div>
          <ul className="bento sgrid__services" role="list">
            {SERVICES.map((s) => (
              <li key={s.title} className="bento__card sgrid__service">
                <span className="bento__head">
                  <span className="sgrid__service-top">
                    <Marks logos={s.logos} />
                    <span className="sgrid__service-index" aria-hidden="true">{s.index} / 05</span>
                  </span>
                  <span className="bento__title">{s.title}</span>
                  <span className="bento__desc">{s.description}</span>
                </span>
                <span className="sgrid__chip" aria-hidden="true">{s.chip}</span>
                <ul className="sgrid__bullets" role="list">
                  {s.bullets.map((b) => (
                    <li key={b} className="sgrid__bullet">
                      <CheckCircle size={15} weight="duotone" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        {/* The live workflow. Its caption and the tool chips sit in a header
            above the window, so the canvas gets the whole glass width. */}
        <div className="sgrid__flow">
          <header className="sgrid__flow-head">
            <div className="sgrid__flow-copy">
              <span className="sgrid__flow-eyebrow">Live automation</span>
              <h2 className="sgrid__flow-title">No lead waits on a person.</h2>
              <p className="sgrid__flow-sub">
                A form comes in, the CRM updates, reminders go out and AI follows up with anyone not ready yet. The follow-up discipline I ran with BPO teams, now on autopilot.
              </p>
            </div>
            <ul className="sgrid__flow-tools" role="list" aria-label="Tools that power this flow">
              {TOOLS.map(({ Icon: ToolIcon, label }) => (
                <li key={label} className="sgrid__flow-tool">
                  <ToolIcon size={14} weight="duotone" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </header>
          <div className="sgrid__flow-main">
            <Autopilot compact maxScale={1.08} />
          </div>
        </div>
      </div>
    </section>
  )
}
