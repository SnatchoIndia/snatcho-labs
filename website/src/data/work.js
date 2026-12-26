export const INTERNAL_DEMONSTRATIONS = [
  {
    id: 'snatcho-labs-platform',
    badge: 'Internal Snatcho Labs Engineering',
    specCode: 'ARCH_DEMO // 01',
    title: 'Snatcho Labs Corporate Platform & Edge Lead Pipeline',
    context:
      'Built internally by Snatcho Labs to replace a monolithic single-page template with a modular, security-hardened B2B engineering site.',
    architecture: [
      'Three-layer CSS token system (Primitive -> Semantic -> Component) with self-hosted Manrope and JetBrains Mono variable fonts',
      'Route-level React.lazy code splitting across 8 public routes with semantic landmarks and reduced-motion compliance',
      'Zero-secret client bundle paired with a Cloudflare Worker POST /api/contact endpoint, edge rate limiting, and Resend transactional mail',
      'Technical SEO & AEO/GEO layer: per-route canonicals, factual JSON-LD schemas, XML sitemap, robots policy, and llms.txt',
    ],
    stack: ['React 18', 'Vite 8', 'Cloudflare Workers', 'Resend API', 'AWS S3 / CloudFront'],
  },
  {
    id: 'reference-erp-gateway',
    badge: 'Internal Reference Architecture',
    specCode: 'ARCH_DEMO // 02',
    title: 'Multi-Branch Operational Portal & API Integration Blueprint',
    context:
      'A documented Snatcho Labs reference architecture demonstrating how SMEs unify inventory, invoicing, and approval workflows without brittle spreadsheet syncs.',
    architecture: [
      'Role-scoped web console separating branch operators, finance reviewers, and system administrators',
      'Idempotent webhook ingestion and retry queue design for payment gateway and accounting ledger synchronization',
      'Strict server-side schema validation, audit log trails, and least-privilege database access boundaries',
      'Predictable relational reporting layer supporting multi-branch reconciliation',
    ],
    stack: ['Type-safe APIs', 'Relational SQL', 'RBAC', 'Webhook Queues'],
  },
  {
    id: 'reference-ai-workflow',
    badge: 'Internal Reference Architecture',
    specCode: 'ARCH_DEMO // 03',
    title: 'Bounded AI Intake & Workflow Triage Pattern',
    context:
      'Internal Snatcho Labs architectural pattern for combining structured business rules with LLM-assisted classification while keeping deterministic validation in control.',
    architecture: [
      'Deterministic pre-validation, payload size bounds, and PII redaction before external model calls',
      'Structured JSON schema enforcement with strict fallback to deterministic rules on model timeout or uncertainty',
      'Human-in-the-loop approval queues for customer-facing responses or financial actions',
      'Per-tenant usage metering and bounded retry logic to keep inference costs predictable',
    ],
    stack: ['Structured Outputs', 'Edge Validation', 'Audit Logging', 'Human-in-the-Loop'],
  },
];

export const CLIENT_PORTFOLIO_STATUS = {
  title: 'Client Case Studies',
  statusLabel: 'Available Upon Direct Discussion',
  description:
    'Snatcho Labs does not publish fabricated client logos, invented metrics, or unverified testimonials. Specific project walkthroughs and architectural references are shared privately during scoping calls where confidentiality and NDA boundaries permit.',
};
