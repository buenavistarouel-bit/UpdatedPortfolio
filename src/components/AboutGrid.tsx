import { useState, type CSSProperties } from 'react'
import { ArrowUpRight, Cpu, GraduationCap, MapPin } from '@/components/slab'
import { profile } from '@/data/profile'

/**
 * AboutGrid - the About view as a fixed viewport.
 *
 * One glass sheet, two columns: who you are on the left, the illustration
 * on the right. Sized to the panel, so nothing here scrolls.
 *
 * The left column is a ladder, not a paragraph block: one display statement,
 * one line of context, then the four things you do - each carrying the marks
 * of the tools it is built with. The tools are the proof, so they are the
 * visual. Swap the marks below for your own (any square SVG/PNG in public/).
 */

const GHL = { src: '/icons/gohighlevel.png', name: 'GoHighLevel' }
const CLAUDE = { src: '/icons/ai/claude-color.svg', name: 'Claude' }
const VSCODE = { src: '/icons/vscode.svg', name: 'VS Code' }
const GITHUB = { src: '/icons/ai/github.svg', name: 'GitHub' }
const REACT = { src: '/icons/ai/react.svg', name: 'React' }
const VITE = { src: '/icons/ai/vite.svg', name: 'Vite' }
const GWS = { src: '/icons/googleworkspace.svg', name: 'Google Workspace' }
const SLACK = { src: '/icons/ai/slack-color.svg', name: 'Slack' }
const ZENDESK = { src: '/icons/zendesk.svg', name: 'Zendesk' }

type Capability = {
  index: string
  title: string
  marks: { src: string; name: string }[]
}

const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: 'Senior Team Manager & Client Success',
    marks: [GWS, SLACK, ZENDESK],
  },
  {
    index: '02',
    title: 'GoHighLevel CRM Automation',
    marks: [GHL],
  },
  {
    index: '03',
    title: 'Vibe Coding with Claude Code',
    marks: [CLAUDE, VSCODE, GITHUB],
  },
  {
    index: '04',
    title: 'AI-Assisted Web Builds',
    marks: [CLAUDE, REACT, VITE],
  },
]

/** Jaxon, the mascot, one image per pose. A click moves to the next one. */
const JAXON_POSES = ['wave', 'point', 'thumbs-up', 'celebrate', 'present', 'think', 'walk', 'sit', 'idle']
const preloadPoses = () => JAXON_POSES.forEach((n) => { new Image().src = `/jaxon/${n}.webp` })

function Jaxon({ className }: { className: string }) {
  const [pose, setPose] = useState(0)
  return (
    <button
      type="button"
      className={`agrid__jaxon ${className}`}
      onPointerEnter={preloadPoses}
      onFocus={preloadPoses}
      onClick={() => setPose((i) => (i + 1) % JAXON_POSES.length)}
      aria-label="Jaxon, my mascot. Show the next pose"
    >
      <img src={`/jaxon/${JAXON_POSES[pose]}.webp`} alt="" decoding="async" />
    </button>
  )
}

export default function AboutGrid() {
  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <h1 className="pgrid__title" id="about-title">
          {`Hi, I’m ${profile.firstName}.`}
        </h1>
        <p className="pgrid__lede">
          Senior Team Manager and aspiring AI engineer. I lead support teams and build the
          automations that take manual work off them.
        </p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <Jaxon className="agrid__jaxon--desk" />
          <p className="agrid__lead">
            Ten years of running support teams taught me where operations break.
            <span> Now I build the automations that fix them.</span>
          </p>

          <p className="agrid__note">
            <strong>10+ years in BPO</strong>, leading teams of up to 30 for WEX, HP, Amazon,
            AT&amp;T and Kaspersky, and promoted to Senior Team Manager on account results. I build
            GoHighLevel workflows that cut manual work, and I am learning AI engineering with
            Claude Code - this site is one of my first builds.
          </p>

          <ul className="agrid__caps" role="list">
            {CAPABILITIES.map((c) => (
              <li key={c.index} className="agrid__cap">
                <span className="agrid__cap-marks">
                  {c.marks.map((m, i) => (
                    <span
                      key={m.name}
                      className="agrid__mark"
                      style={{ '--i': c.marks.length - i } as CSSProperties}
                    >
                      <img src={m.src} alt={m.name} loading="lazy" decoding="async" />
                    </span>
                  ))}
                </span>
                <span className="agrid__cap-title">{c.title}</span>
              </li>
            ))}
          </ul>

          {/* One plate, two cells sharing a mark / title / meta anatomy. */}
          <div className="agrid__bar">
            <span className="agrid__cell">
              <span className="agrid__cell-mark agrid__cell-mark--blue">
                <Cpu size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Aspiring AI Engineer</span>
                <span className="agrid__cell-meta">AI native builder</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <GraduationCap size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">BS Information Technology</span>
                <span className="agrid__cell-meta">Tarlac State University</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">GMT+8, Asia/Manila</span>
              </span>
            </span>

            <a
              className="agrid__cell agrid__cell--link"
              href="https://www.linkedin.com/in/rouel-buenavista-017247239/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="agrid__cell-mark agrid__cell-mark--plain">
                <img src="/icons/linkedin.svg" alt="" loading="lazy" decoding="async" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Rockstar Coach of the Year</span>
                <span className="agrid__cell-meta">Customer success coaching award</span>
              </span>
              <ArrowUpRight className="agrid__cell-go" size={15} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="agrid__portrait">
          <img
            src={profile.hero.portraitSrc}
            alt={profile.hero.portraitAlt}
            loading="eager"
            decoding="async"
            width={400}
            height={400}
          />
          <Jaxon className="agrid__jaxon--mob" />
        </div>
      </div>
    </section>
  )
}
