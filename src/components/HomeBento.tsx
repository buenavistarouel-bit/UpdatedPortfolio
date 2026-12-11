import type React from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  FolderOpen,
  User,
  Robot,
  RocketLaunch,
  Stack,
  Quotes,
  FunnelSimple,
  Gear,
  AddressBook,
  Globe,
  AppWindow,
} from '@/components/slab'
import { mySites, type Funnel } from '@/data/funnels'
import { profile } from '@/data/profile'

/**
 * Home's showcase: one card per rail view, each an index of what that view
 * holds, each built from content the portfolio already ships. Every card is
 * a link. Nothing here invents a fact - the funnels, the tools, the clients
 * and the credentials are the same records the views render in full.
 *
 * Motion is transform-only on a clipped inner track, so a card never adds
 * height and Home stays a single viewport.
 */

const thumbSrc = (f: Funnel) =>
  `/home/${f.dir ?? 'funnels'}-${f.file.replace('.html', '.jpeg')}`

const PROJECT_SHOTS = mySites

const OFFERS = [
  { Icon: FunnelSimple, title: 'AI-assisted Funnels', note: 'Landing pages built to turn clicks into booked leads.' },
  { Icon: Gear, title: 'GHL Automation', note: 'Follow-up that never forgets a lead.' },
  { Icon: AddressBook, title: 'CRM Setup', note: 'A CRM set up the way your team actually works.' },
  { Icon: Globe, title: 'Website', note: 'A fast site you own outright.' },
  { Icon: AppWindow, title: 'Apps', note: 'Small tools that remove a daily headache.' },
] as const

const CLIENTS = [
  { name: 'Client Name 1', role: 'PLACEHOLDER - your role for them', work: 'Tag · Tag · Tag', logo: '/placeholders/logo.svg' },
  { name: 'Client Name 2', role: 'PLACEHOLDER - your role for them', work: 'Tag · Tag · Tag', logo: '/placeholders/logo.svg' },
  { name: 'Client Name 3', role: 'PLACEHOLDER - your role for them', work: 'Tag · Tag · Tag' },
]

// Three photos of you, fanned. Small copies are fine - the fan shows them under 100px.
const PHOTOS = [profile.avatarSrc, profile.hero.portraitSrc, `${profile.avatarSrc}?3`]

// The tool tiles that burst out of the Focus badge on hover.
const FOCUS_TOOLS = [
  { name: 'Claude Code', src: '/icons/claude-code-logo.png' },
  { name: 'Hermes', src: '/icons/ai/hermes.svg' },
  { name: 'Codex', src: '/icons/ai/codex.svg' },
  { name: 'Python', src: '/icons/ai/python.svg' },
  { name: 'Kimi', src: '/icons/ai/kimi-color.svg' },
  { name: 'Cursor', src: '/icons/ai/cursor.svg' },
  { name: 'GLM', src: '/icons/ai/zhipu.svg' },
  { name: 'Qwen', src: '/icons/ai/qwen.svg' },
]

function CardHead({
  Icon,
  title,
  desc,
}: {
  Icon: typeof FolderOpen
  title: string
  desc: string
}) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon">
          <Icon size={20} weight="fill" aria-hidden="true" />
        </span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
    </header>
  )
}

export default function HomeBento() {

  return (
    <nav className="bento" aria-label="Explore the portfolio">
      {/* Projects: the funnel thumbnails drift upward on a looped track. */}
      <Link to="/projects" className="bento__card bento__card--projects">
        <CardHead Icon={FolderOpen} title="Projects" desc="AI agents, websites and tools I built with Claude Code." />
        <div className="bento__media bento__reel" aria-hidden="true">
          <div className="bento__reel-track">
            {[...PROJECT_SHOTS, ...PROJECT_SHOTS].map((f, i) => (
              <span key={i} className="bento__shot">
                <img src={thumbSrc(f)} alt="" loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} decoding="async" />
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* About: a fanned stack of photos. */}
      <Link to="/about" className="bento__card bento__card--about">
        <CardHead Icon={User} title="About" desc="10+ years leading BPO teams, now building automations with AI." />
        <div className="bento__media bento__fan" aria-hidden="true">
          {PHOTOS.map((src, i) => (
            <span key={src} className="bento__photo" style={{ ['--i' as string]: i }}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      </Link>

      {/* AI builds: the same project screenshots, drifting on a looped track. */}
      <Link to="/projects" className="bento__card bento__card--ai">
        <CardHead Icon={Robot} title="AI Builds" desc="Apps I vibe code with Claude Code, like my RGB Library." />
        <div className="bento__media bento__reel" aria-hidden="true">
          <div className="bento__reel-track">
            {[...PROJECT_SHOTS, ...PROJECT_SHOTS].map((f, i) => (
              <span key={i} className="bento__shot">
                <img src={thumbSrc(f)} alt="" loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} decoding="async" />
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Focus: where you are headed, on the badge plate. */}
      <Link to="/about" className="bento__card bento__card--creds">
        <CardHead Icon={RocketLaunch} title="Focus" desc="Aspiring AI Engineer. AI Native Builder." />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring">
            <span className="bento__fw-icon">
              <RocketLaunch size={44} weight="regular" />
            </span>
            {Array.from({ length: 20 }, (_, i) => (
              <span
                key={`r${i}`}
                className="bento__fw-ray"
                style={{ '--a': `${-5 + Math.floor((i + 1) / 2) * 36 - (i % 2 ? 8 : 0)}deg`, '--k': i % 3 ? 0.92 : 1.15 } as CSSProperties}
              />
            ))}
            {Array.from({ length: 14 }, (_, i) => (
              <span
                key={`s${i}`}
                className="bento__fw-spark"
                style={{ '--a': `${(i * 137.5) % 360}deg`, '--k': 1.35 + ((i * 2) % 5) * 0.12 } as CSSProperties}
              />
            ))}
            {FOCUS_TOOLS.map((t, i) => (
              <span
                key={t.name}
                className="bento__fw-tile"
                style={{ '--a': `${22.5 + i * 45}deg`, '--k': i % 2 ? 0.9 : 1, '--i': i } as CSSProperties}
              >
                <img src={t.src} alt="" decoding="async" />
              </span>
            ))}
          </span>
          <span className="bento__badge-tag">AI Native Builder</span>
        </div>
        <span className="sr-only">Built with {FOCUS_TOOLS.map((t) => t.name).join(', ')}.</span>
      </Link>

      {/* Services: the five offers as a compact index. */}
      <Link to="/services" className="bento__card bento__card--services">
        <CardHead Icon={Stack} title="Services" desc="What I build for businesses that run on GHL." />
        <ul className="bento__media bento__offers" role="list">
          {OFFERS.map(({ Icon, title, note }, i) => (
            <li key={title} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile">
                <Icon size={15} weight="duotone" aria-hidden="true" />
              </span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{title}</span>
                <span className="bento__offer-note">{note}</span>
              </span>
              <span className="bento__offer-num" aria-hidden="true">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>
      </Link>

      {/* Testimonials: client cards drifting up a clipped column. */}
      <Link to="/testimonials" className="bento__card bento__card--quotes">
        <CardHead Icon={Quotes} title="Testimonials" desc="PLACEHOLDER - one line on your clients." />
        <div className="bento__media bento__reviews" aria-hidden="true">
          <div className="bento__reviews-track">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <span key={i} className="bento__review">
                <span className="bento__review-top">
                  {c.logo ? (
                    <img src={c.logo} alt="" width={18} height={18} />
                  ) : (
                    <Quotes size={14} weight="fill" />
                  )}
                  <b>{c.name}</b>
                </span>
                <span className="bento__review-role">{c.role}</span>
                <span className="bento__review-work">{c.work}</span>
              </span>
            ))}
          </div>
        </div>
      </Link>
    </nav>
  )
}
