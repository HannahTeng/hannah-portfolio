// All facts here come from Hannah's December 2026 resumes. Update this file when the resume changes.
export type Skill = {
  id: string
  img: string
  w: number
  h: number
  name: string
  line: string
  examples: { title: string; text: string; href?: string; link?: string }[]
}

// One icon per skill. Projects are examples under the skill they show.
export const skills: Skill[] = [
  {
    id: 'ai-agents', img: '/objects/brain.webp', w: 592, h: 481,
    name: 'AI agents',
    line: 'I build agents that work inside a team’s own systems and leave the important decisions to people.',
    examples: [
      { title: 'Clinical research', text: 'Researchers at USC’s Alzheimer’s institute ask questions about trial data in plain English. I built the agent with 40+ data managers and biostatisticians, and they use it daily.' },
      { title: 'Warehouse operations', text: 'Managers ask about their own warehouse data. The model picks the analysis, code computes every number, and raw data stays on the client’s machine.' },
      { title: 'Accessible learning', text: 'For a hackathon, I built the backend of AbleEdu, a talking tutor with visual, auditory, ADHD and reading modes.' },
    ],
  },
  {
    id: 'ai-evaluation', img: '/objects/dice.webp', w: 592, h: 566,
    name: 'AI evaluation',
    line: 'I check that an agent is right before anyone relies on it.',
    examples: [
      { title: 'Tests on every change', text: 'The evaluation harness I built for the research agent caught a retrieval bug that spot checks had missed.' },
      { title: 'AI scientists that p-hack', text: 'I led the safety extension of an AI-scientist project. It plants true and false effects, adds an adversary that p-hacks on purpose, and compares self-graded agents with agents trained on certified results.' },
    ],
  },
  {
    id: 'data-analysis', img: '/objects/chart.webp', w: 592, h: 617,
    name: 'Data analysis',
    line: 'I find the number that is wrong and explain what to do about it.',
    examples: [
      { title: 'The missing 75%', text: 'A fulfillment client’s outbound report left out 75% of the units it shipped. I found the gap, fixed the metric and automated the daily report from 160K+ rows.' },
      { title: 'Why users leave', text: 'At Wekruit I ran A/B tests, funnel analysis and survival models that guided product changes.' },
    ],
  },
  {
    id: 'health-data', img: '/objects/pills.webp', w: 592, h: 936,
    name: 'Health data',
    line: 'I work with insurance claims, hospital records and clinical trial data.',
    examples: [
      { title: 'Medicare drug costs', text: 'A three-level model on 1M+ Part D records. A prescriber’s specialty explained far more of the variation in oncology drug costs than location did.' },
      { title: 'ICU sepsis', text: 'I compared three models for predicting ICU mortality on MIMIC‑IV, then built a demo on synthetic data.', href: 'https://hannahteng.shinyapps.io/sepsis-mortality-demo/', link: 'Try the demo' },
    ],
  },
  {
    id: 'product-frontend', img: '/objects/window.webp', w: 592, h: 660,
    name: 'Product and frontend',
    line: 'I turn the way a business runs into screens people can use.',
    examples: [
      { title: 'Education platform', text: 'I designed the parent, student and teacher interfaces for an education company in Irvine.' },
      { title: 'Tools inside existing systems', text: 'I build Odoo modules and Shopify admin apps, so new features appear where a team already works.' },
    ],
  },
  {
    id: 'growth', img: '/objects/mail.webp', w: 592, h: 452,
    name: 'Growth and partnerships',
    line: 'I automate the first contact, then have the conversation myself.',
    examples: [
      { title: 'Hirey.ai', text: 'Reached 500+ prospective clients in two weeks across LinkedIn, email, X, Facebook and Instagram.' },
      { title: 'AI products', text: 'I run email and LinkedIn growth for Mail Magic AI and Athena AI through DevFortress.' },
    ],
  },
]

export const certificates: { name: string; issuer: string; href?: string }[] = [
  { name: 'Agentic AI, Professional', issuer: 'NVIDIA' },
  { name: 'Generative AI LLMs, Associate', issuer: 'NVIDIA', href: 'https://credential.nvidia.com/4deee344-168a-47eb-b51f-763b29adce5f' },
  { name: 'Certified Data Management Professional', issuer: 'DAMA' },
  { name: 'Google Data Analytics', issuer: 'Google', href: 'https://coursera.org/verify/professional-cert/ETHEFH5GQJWE' },
  { name: 'IBM Data Science', issuer: 'IBM' },
  { name: 'IBM Business Analysis', issuer: 'IBM' },
]

export const roles = {
  now: [
    { org: 'Flowact AI', role: 'Forward Deployed Engineer', when: 'Mar 2026 to now', text: 'I run discovery with operators and managers across 5+ industries, scope the agent, ship it, and train the people who use it. I also designed the agent platform every client deployment runs on.' },
    { org: 'Hirey.ai', role: 'Business Development Representative', when: 'Nov 2026 to now', text: 'I automate partnership outreach, negotiate with the partners who engage, and lead the Christmas startup event campaign.' },
    { org: 'DevFortress', role: 'Growth and BD Operations', when: 'Nov 2026 to now', text: 'I run email and LinkedIn growth for two client products, Mail Magic AI and Athena AI, and work with three Shopify partners.' },
  ],
  before: [
    { org: 'ATRI, University of Southern California', role: 'Data Management Intern, AI Agents', when: 'Jun to Aug 2026', text: 'Built the Alzheimer’s research agent and the evaluation harness behind it.' },
    { org: 'Wekruit', role: 'Data Scientist', when: 'Sep to Dec 2025', text: 'Ran A/B tests, funnel analysis and survival models to find where users dropped off, and turned the results into product changes.' },
  ],
}
