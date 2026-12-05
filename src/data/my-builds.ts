/** Short snippets of the projects in Rouel's Projects folder, shown on the Projects tab. */
export type Build = { title: string; desc: string; tags: string[] }

export const MY_BUILDS: Build[] = [
  {
    title: 'RGB DIGITALS Office',
    desc: 'A virtual office where each team member is an AI agent running on Claude Code, streamed live to the browser.',
    tags: ['Claude Code', 'Node.js', 'Multi-agent'],
  },
  {
    title: 'AI Agent Office 3D',
    desc: 'A 3D office scene that shows AI agents at their desks, working.',
    tags: ['HTML', '3D', 'Animation'],
  },
  {
    title: 'RGBLibrary',
    desc: 'A motion library with 686 website animations in 49 sections. Copy the prompt or the code.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Team KPI Dashboard',
    desc: 'Daily KPIs per team member against targets, built from how I ran BPO teams.',
    tags: ['Node.js', 'SQLite', 'Dashboard'],
  },
  {
    title: 'Northline Motors',
    desc: 'A website for a Toyota and Honda car export business.',
    tags: ['Website', 'HTML', 'CSS'],
  },
  {
    title: 'Lupa Property Desk',
    desc: 'A property investing desk for buyers in the Philippines.',
    tags: ['Website', 'Real estate'],
  },
  {
    title: 'Kids Coloring Books',
    desc: 'A Python tool that makes print-ready KDP coloring books: interior, cover and the Amazon listing.',
    tags: ['Python', 'Amazon KDP', 'Automation'],
  },
  {
    title: 'Talking Explainers',
    desc: 'Narrated explainer videos with lip-synced cartoon mascots, made with HyperFrames.',
    tags: ['HyperFrames', 'Video', 'AI'],
  },
]
