import { Link } from 'react-router-dom'
import { Stack, Coffee } from '@/components/slab'
import { profile } from '@/data/profile'
import QuickMenu from './QuickMenu'
import FilmPlayer from './FilmPlayer'

/**
 * Home on a phone, the parts the rail and the bento used to carry:
 *
 *   HomeProfile  avatar, name, verified mark, handle and the QuickMenu
 *                (theme + accessibility) - the rail's identity block, laid flat
 *   HomeStats    three proof facts (profile.stats), each named by a glyph so
 *                it reads at a glance
 *   HomeExplore  one shelf card per rail view in a snap row, then the first
 *                testimonial as a video stage
 */

export function HomeProfile() {
  return (
    <header className="hprofile">
      <img className="hprofile__avatar" src={profile.avatarSrc} alt="" width={56} height={56} />
      <div className="hprofile__who">
        <span className="hprofile__name">
          {profile.name}
        </span>
        <span className="hprofile__handle">
          {profile.handle} · {profile.role}
        </span>
      </div>
      <QuickMenu className="hprofile__menu" />
    </header>
  )
}

export function HomeStats() {
  return (
    <ul className="hstats" role="list">
      {profile.stats.map(({ value, label, Icon }, i) => (
        <li key={i}>
          <Icon className="hstats__icon" size={18} weight="duotone" aria-hidden="true" />
          <b className="hstats__value">{value}</b>
          <span className="hstats__label">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const TILES = [
  { n: '01', label: 'Projects', to: '/projects', title: 'AI agents, websites and tools', desc: 'Built with Claude Code.', img: '/home/samples-rgb-digitals-office.jpeg' },
  { n: '02', label: 'AI Builds', to: '/projects', title: 'Apps I vibe code with Claude Code', desc: 'Like my RGB Library.', video: '/videos/vibe-code-sm.mp4' },
  { n: '03', label: 'Services', to: '/services', title: 'Funnels, GHL automation, CRM, sites and apps', desc: 'What I build for businesses that run on GHL.', Icon: Stack },
  { n: '04', label: 'Showcase', to: '/showcase', title: 'RGB DIGITALS Office', desc: 'An office where every employee is an AI agent.', Icon: Coffee, accent: true },
  { n: '06', label: 'About', to: '/about', title: `Hi, I'm ${profile.firstName}.`, desc: '10+ years leading BPO teams, now building automations with AI.', img: profile.avatarSrc },
] as const

export function HomeExplore() {
  return (
    <>
      <div className="hsec">
        <h2 className="hsec__title">Explore</h2>
      </div>
      <ul className="htiles" role="list">
        {TILES.map((t) => (
          <li key={t.n}>
            <Link to={t.to} className={`htile${'accent' in t && t.accent ? ' htile--accent' : ''}`}>
              {'video' in t ? (
                <span className="htile__media">
                  <video className="htile__img" src={t.video} poster="/videos/vibe-code-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
                </span>
              ) : 'img' in t ? (
                <span className="htile__media"><img className="htile__img" src={t.img} alt="" loading="lazy" /></span>
              ) : (
                <span className="htile__media htile__glyph"><t.Icon size={52} weight="duotone" aria-hidden="true" /></span>
              )}
              <span className="htile__body">
                <span className="htile__n">{t.label}</span>
                <span className="htile__title">{t.title}</span>
                <span className="htile__desc">{t.desc}</span>
              </span>
            </Link>
          </li>
        ))}
        <li>
          <FilmPlayer className="htile htile--film">
            <span className="htile__media"><img className="htile__img" src="/film/poster-wide.jpg" alt="" loading="lazy" /></span>
            <span className="htile__body">
              <span className="htile__n">Film</span>
              <span className="htile__title">My work in 26 seconds</span>
              <span className="htile__desc">Tap to play, sound on.</span>
            </span>
          </FilmPlayer>
        </li>
      </ul>
    </>
  )
}
