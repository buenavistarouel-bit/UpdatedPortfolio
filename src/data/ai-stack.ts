/**
 * The systems tree shown in the Projects "systems" pop-up (and as chips on
 * Home and in the Projects bento card).
 *
 * This file is the ONLY place node copy lives. AIStack.tsx and AIStackGrid.tsx
 * render whatever shape they find here, so swapping in content is a data edit
 * and never a JSX edit. Keep the exported names and types stable.
 *
 * Every value below is a PLACEHOLDER. Shape rules:
 * - The root is you. Its children are the categories (branches).
 * - A branch with `status` is itself a system; a branch without one is a
 *   group whose children are the systems.
 * - Status is what the thing actually does today: "Live" (in use by others),
 *   "Internal" (works, you use it), "Beta".
 * - Logo marks in AIStackGrid.tsx are keyed by the node `id` below.
 */

import {
  Sparkle,
  Robot,
  Article,
  FilmSlate,
  UsersThree,
  Database,
  MagnifyingGlass,
  Browser,
  Broadcast,
} from '@/components/slab'
import type { Icon } from '@/components/slab'
import { profile } from '@/data/profile'

export type StackStatus = 'Live' | 'Internal' | 'Beta'

/** A vendor mark, masked to a single ink colour so the row reads as one set
 *  rather than a rainbow of brand palettes. Only marks that already exist in
 *  public/icons are listed. */
export type StackLogo = { src: string; name: string }

export type StackNode = {
  id: string
  name: string
  /** One plain sentence a non-technical client understands. */
  what: string
  /** Real stack / model / where it runs. Rendered small and muted. */
  stack?: string
  status?: StackStatus
  /** Phosphor glyph for the card's mark tile. Every node has one. */
  Icon: Icon
  logos?: StackLogo[]
  children?: StackNode[]
}

const ANTHROPIC: StackLogo = { src: '/icons/anthropic.svg', name: 'Anthropic' }

/** Single root: you. Branches are the categories. */
export const aiStack: StackNode = {
  id: 'root',
  Icon: Sparkle,
  name: profile.name,
  what: 'The AI agents, websites and tools I have built with Claude Code.',
  stack: 'Claude Code',
  children: [
    {
      id: 'ai-agents',
      Icon: Robot,
      name: 'AI agents',
      what: 'Offices where AI agents do the work, and you can watch them do it.',
      children: [
        {
          id: 'rgb-digitals-office',
          Icon: UsersThree,
          logos: [ANTHROPIC],
          name: 'RGB DIGITALS Office',
          what: 'A virtual office where each team member is an AI agent running on Claude Code, streamed live to the browser.',
          stack: 'Claude Code, Node.js, multi-agent',
          status: 'Internal',
        },
        {
          id: 'ai-office-3d',
          Icon: Robot,
          logos: [ANTHROPIC],
          name: 'AI Agent Office 3D',
          what: 'A 3D office scene that shows AI agents at their desks, working.',
          stack: 'HTML, 3D, animation',
          status: 'Internal',
        },
      ],
    },
    {
      id: 'sites-tools',
      Icon: Browser,
      name: 'Websites and tools',
      what: 'Sites and dashboards built for a real use, from car exports to team KPIs.',
      children: [
        {
          id: 'rgblibrary',
          Icon: Article,
          logos: [ANTHROPIC],
          name: 'RGBLibrary',
          what: 'A motion library with 686 website animations in 49 sections. Copy the prompt or the code.',
          stack: 'HTML, CSS, JavaScript',
          status: 'Internal',
        },
        {
          id: 'team-kpi-dashboard',
          Icon: Database,
          logos: [ANTHROPIC],
          name: 'Team KPI Dashboard',
          what: 'Daily KPIs per team member against targets, built from how I ran BPO teams.',
          stack: 'Node.js, SQLite',
          status: 'Internal',
        },
        {
          id: 'northline-motors',
          Icon: Broadcast,
          logos: [ANTHROPIC],
          name: 'Northline Motors',
          what: 'A website for a Toyota and Honda car export business.',
          stack: 'HTML, CSS',
          status: 'Internal',
        },
        {
          id: 'lupa-property-desk',
          Icon: MagnifyingGlass,
          logos: [ANTHROPIC],
          name: 'Lupa Property Desk',
          what: 'A property investing desk for buyers in the Philippines.',
          stack: 'HTML, CSS',
          status: 'Internal',
        },
      ],
    },
    {
      id: 'content',
      Icon: FilmSlate,
      name: 'Content automation',
      what: 'Tools that turn one prompt into a finished book or video.',
      children: [
        {
          id: 'kids-coloring-books',
          Icon: Sparkle,
          logos: [ANTHROPIC],
          name: 'Kids Coloring Books',
          what: 'A Python tool that makes print-ready KDP coloring books: interior, cover and the Amazon listing.',
          stack: 'Python, Amazon KDP',
          status: 'Internal',
        },
        {
          id: 'talking-explainers',
          Icon: FilmSlate,
          logos: [ANTHROPIC],
          name: 'Talking Explainers',
          what: 'Narrated explainer videos with lip-synced cartoon mascots, made with HyperFrames.',
          stack: 'HyperFrames, video, AI',
          status: 'Internal',
        },
      ],
    },
  ],
}
