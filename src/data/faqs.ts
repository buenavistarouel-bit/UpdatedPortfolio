export type QA = { q: string; a: string }

/**
 * The questions people ask before they email. One list, used by the FAQ
 * accordion on the Contact view (and the legacy long-scroll FAQ section).
 * Five questions, two or three sentences each: the accordion sits in a
 * fixed panel and more than that pushes the email row off the plate.
 */
export const FAQS: QA[] = [
  {
    q: 'What do you actually build?',
    a: 'GoHighLevel automation, AI automations on n8n, Zapier, and Make, CRM setup, funnels, custom websites, and small apps. Most of it for coaches and agencies who are losing leads to manual follow-up.',
  },
  {
    q: 'How fast can you start?',
    a: 'Same week for small fixes. Larger builds get a kickoff call within 48 hours. I work Manila time and overlap most US and EU schedules.',
  },
  {
    q: 'Do I have to be on GoHighLevel?',
    a: 'No. Most of my work is GHL, but I have also built on Zapier, n8n, and custom CRMs. If your stack is a bad fit I will say so upfront.',
  },
  {
    q: 'How much do you charge?',
    a: 'Depends on the build. We hop on a discovery call so I can see the actual problem, then I send a written proposal with scope and price. No padded estimates.',
  },
  {
    q: 'What happens after I write?',
    a: 'I read it the same day and reply within one business day. You get a plan if I can automate it, or a straight no if I cannot.',
  },
]
