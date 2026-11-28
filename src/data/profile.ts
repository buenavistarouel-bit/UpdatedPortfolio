/**
 * YOUR IDENTITY - start here.
 *
 * Everything that says who you are lives in this file: name, handle, photo,
 * socials, email and the Home headline. Every value below is a PLACEHOLDER.
 * Replace the text, or hand this file to your AI assistant and tell it what
 * to put in each field.
 *
 * Page-specific copy (projects, services, testimonials, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

import { Briefcase, UsersThree, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Rouel Buenavista',
  firstName: 'Rouel',
  handle: '@rouel017',
  role: 'Senior Team Manager',
  avatarSrc: '/rouel-avatar.webp',
  verifiedLabel: 'PLACEHOLDER - what the tick means (e.g. a certification)',
  email: 'buenavistarouel@gmail.com',
  location: 'Tarlac, Philippines',
  // Pick any icon from https://phosphoricons.com and import it above.
  stats: [
    { value: '10+ yrs', label: 'BPO leadership', Icon: Briefcase },
    { value: '30', label: 'Team members led', Icon: UsersThree },
    { value: 'GMT+8', label: 'Philippines', Icon: Clock },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'I lead teams.', line2: 'Now I automate the work.' },
  hero: {
    body: 'Senior Team Manager with 10+ years in BPO, building GoHighLevel automations and learning AI engineering to take manual work off support teams.',
    portraitSrc: '/rouel-portrait.webp',
    portraitAlt: 'Rouel Buenavista',
  },
  socials: [
    { label: 'Facebook profile', href: 'https://www.facebook.com/rouel017', iconPath: '/icons/facebook.svg' },
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/rouel-buenavista-017247239/', iconPath: '/icons/linkedin.svg' },
    { label: 'Email me', href: 'mailto:buenavistarouel@gmail.com', iconPath: '/icons/gmail.svg' },
    { label: 'GitHub profile', href: 'https://github.com/buenavistarouel-bit', iconPath: '/icons/ai/github.svg' },
  ],
}
