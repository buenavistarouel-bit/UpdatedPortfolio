import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { X } from '@/components/slab'
import { profile } from '@/data/profile'

/**
 * A scripted chat bot, fixed bottom-right. No AI and no server: the visitor
 * picks a quick reply and gets a fixed answer with a link to the right page.
 * Swap AVATAR for the cartoon image once it is in public/.
 */

const AVATAR = '/chat-avatar.webp'

type Reply = { text: string; link?: { to: string; label: string }; mail?: boolean }
type Topic = { id: string; label: string; reply: Reply }
type Message = { from: 'bot' | 'me'; text: string; link?: Reply['link']; mail?: boolean }

const TOPICS: Topic[] = [
  {
    id: 'services',
    label: 'What do you offer?',
    reply: {
      text: 'I build for businesses that run on GoHighLevel: AI-assisted funnels, GHL automation, CRM setup, websites and apps.',
      link: { to: '/services', label: 'See services' },
    },
  },
  {
    id: 'projects',
    label: 'Show me your projects',
    reply: {
      text: 'Things I have built with Claude Code: an office of AI agents, a library of 686 website animations, a team KPI dashboard and websites like Northline Motors.',
      link: { to: '/projects', label: 'Open projects' },
    },
  },
  {
    id: 'about',
    label: 'Who is Rouel?',
    reply: {
      text: 'A Senior Team Manager with 10+ years in BPO, leading teams of up to 30. Now I build GHL automations and I am learning AI engineering.',
      link: { to: '/about', label: 'Read about me' },
    },
  },
  {
    id: 'hire',
    label: 'I want to work with you',
    reply: {
      text: `Great. Email me at ${profile.email} or send a message from the contact page and I will get back to you.`,
      link: { to: '/contact', label: 'Go to contact' },
      mail: true,
    },
  },
]

const GREETING: Message = {
  from: 'bot',
  text: `Hi, I'm ${profile.firstName}. Pick a question below and I will point you to the right page.`,
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([GREETING])
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const ask = (t: Topic) =>
    setMessages((m) => [...m, { from: 'me', text: t.label }, { from: 'bot', ...t.reply }])

  return (
    <div className="chatbot">
      {open && (
        <section className="chatbot__panel" role="dialog" aria-label={`Chat with ${profile.firstName}`}>
          <header className="chatbot__head">
            <img className="chatbot__head-avatar" src={AVATAR} alt="" />
            <div className="chatbot__head-text">
              <strong>{profile.name}</strong>
              <span>Quick answers about my work</span>
            </div>
            <button type="button" className="chatbot__close" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={16} />
            </button>
          </header>

          <div className="chatbot__log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`chatbot__msg chatbot__msg--${m.from}`}>
                <p>{m.text}</p>
                {m.link && (
                  <Link className="chatbot__link" to={m.link.to} onClick={() => setOpen(false)}>
                    {m.link.label}
                  </Link>
                )}
                {m.mail && (
                  <a className="chatbot__link" href={`mailto:${profile.email}`}>
                    Email me
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="chatbot__chips">
            {TOPICS.map((t) => (
              <button key={t.id} type="button" className="chatbot__chip" onClick={() => ask(t)}>
                {t.label}
              </button>
            ))}
          </div>
        </section>
      )}

      <button
        type="button"
        className="chatbot__button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : `Chat with ${profile.firstName}`}
      >
        <img src={AVATAR} alt="" />
        <span className="chatbot__dot" aria-hidden="true" />
      </button>
    </div>
  )
}
