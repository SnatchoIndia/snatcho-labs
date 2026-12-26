export const DELIVERY_PHASES = [
  {
    step: '01',
    code: 'DISCOVERY & SCOPING',
    title: 'Clarify the Business Problem First',
    summary:
      'We start with a focused technical discovery session to map your operational constraints, user workflows, integration needs, and budget boundaries.',
    outputs: ['Scope & requirements brief', 'Risk & dependency register', 'Build-vs-buy recommendations'],
  },
  {
    step: '02',
    code: 'SYSTEM ARCHITECTURE',
    title: 'Design Boundaries Before Writing Code',
    summary:
      'Before feature development begins, we define data schemas, API contracts, security controls, and deployment topology so there are no late surprises.',
    outputs: ['Architecture & route blueprint', 'Security & validation model', 'Phased delivery milestones'],
  },
  {
    step: '03',
    code: 'ITERATIVE ENGINEERING',
    title: 'Build, Test & Inspect Incrementally',
    summary:
      'We deliver clean, modular code in verifiable increments—testing responsive UI, edge cases, and API error paths throughout development.',
    outputs: ['Modular React / API codebase', 'Lint, build & integration checks', 'Staging review checkpoints'],
  },
  {
    step: '04',
    code: 'LAUNCH & CONTINUITY',
    title: 'Hardened Deployment & Long-Term Support',
    summary:
      'Systems ship with security headers, crawlability, monitoring readiness, and clear documentation—with optional ongoing maintenance or advisory.',
    outputs: ['Production deployment checklist', 'Clean repository ownership', 'Ongoing advisory & support path'],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    title: 'Maintainability Over Cleverness',
    detail:
      'We favor explicit, readable modules and centralized design/configuration contracts that future engineers can understand and extend safely.',
  },
  {
    title: 'Security by Design',
    detail:
      'Secrets remain strictly server-side. Inputs are validated, output is escaped, rate limits are enforced at the edge, and error messages never leak internals.',
  },
  {
    title: 'Measured Performance',
    detail:
      'We optimize asset delivery, route-level code splitting, font loading, and layout stability—measuring real outputs rather than assuming speed.',
  },
  {
    title: 'Transparent Commercial Terms',
    detail:
      'Requirements, scope boundaries, ownership of code/IP, and trade-offs are documented clearly before execution starts.',
  },
];
