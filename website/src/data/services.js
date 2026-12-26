export const SERVICE_PILLARS = [
  {
    id: 'web-saas',
    code: 'Websites & Web Apps',
    title: 'Business Websites, Portals & SaaS Platforms',
    startingPrice: 'Business websites from ₹15,000 · Web apps from ₹80,000',
    billingNote: 'One-time project build',
    shortSummary:
      'Clean, fast, mobile-ready company websites, customer portals, and multi-user web applications built around real conversions and usability.',
    plainExample:
      'Example: A growing B2B service business replacing an outdated brochure site with clear service pages, automated scoping forms, and a fast client login portal.',
    problem:
      'Generic templated sites look forgettable and convert poorly, while rushed web apps become slow, confusing on phones, and hard to rank on Google.',
    approach:
      'We plan page hierarchy and copy around what customers actually ask first, then engineer a lightweight React frontend with accessible controls, semantic HTML, and technical SEO ready out of the box.',
    deliverables: [
      'Professional business websites (from ₹15,000) & advanced sites (₹35,000+)',
      'Custom web apps, SaaS platforms & client portals (₹80,000+)',
      'Mobile-first responsive layout, contact workflows & clean performance',
      'Search engine setup: canonical links, sitemap, and structured schema',
    ],
    technicalSpecs: [
      'Vite / React modular architecture with route-level code splitting',
      'Three-layer CSS design tokens & self-hosted variable fonts',
      'WCAG AA contrast and keyboard navigation verification',
    ],
    value:
      'A trustworthy digital presence that visitors immediately understand—and web software fast enough for daily operational use.',
  },
  {
    id: 'product-engineering',
    code: 'Startup & App Engineering',
    title: 'Custom Software, MVPs & Product Engineering',
    startingPrice: 'Custom applications scoped from ₹80,000 onwards',
    billingNote: 'One-time build or phased milestones',
    shortSummary:
      'Go from business idea or spreadsheet prototype to a reliable, well-structured software product without hiring a full engineering department first.',
    plainExample:
      'Example: Turning a founder’s core booking, subscription, or marketplace concept into a focused launch-ready Version 1 without paying for bloated features users don’t need yet.',
    problem:
      'Founders and SMEs frequently burn budget building oversized prototypes with agencies who charge extra every time requirements evolve.',
    approach:
      'We define the leanest working version first—locking data models, user flows, payment hooks, and maintainable API boundaries so your Version 1 grows smoothly into Version 2.',
    deliverables: [
      'Scoping blueprint & realistic build plan before writing code',
      'Production web application / MVP built in clear milestones',
      'Razorpay / Stripe payments, authentication & clean admin panels',
      'Full Git repository & clean source ownership transferred to you',
    ],
    technicalSpecs: [
      'Domain-driven data schemas, validated API boundaries & automated tests',
      'CI build verification with lint checks and zero-secret frontend bundles',
      'Clean separation of client UI and stateless Edge/Worker endpoints',
    ],
    value:
      'Ship a dependable first release without hidden technical debt forcing an early rewrite.',
  },
  {
    id: 'enterprise-systems',
    code: 'ERP, CRM & Portals',
    title: 'Business Dashboards, CRM & ERP Systems',
    startingPrice: 'Dashboards from ₹30,000 · Starter ERP from ₹40,000',
    billingNote: 'One-time project build',
    shortSummary:
      'Unify orders, inventory, billing, client onboarding, and team approvals into one tailored portal instead of juggling disconnected sheets and chats.',
    plainExample:
      'Example: Replacing manual WhatsApp stock updates and multi-file Excel tracking with a single role-based portal synced to billing and payment receipts.',
    problem:
      'Off-the-shelf CRMs force rigid workflows and expensive per-seat licenses, while manual Excel + WhatsApp processes create costly reconciliation mistakes.',
    approach:
      'We map how your sales, inventory, and finance teams actually work today, then deploy starter, modular, or white-label ERP/CRM portals linked cleanly to payment and accounting tools.',
    deliverables: [
      'Business dashboards (₹30,000+) & analytics/workflow platforms (₹75,000–₹1,00,000+)',
      'Starter ERP (₹40,000+), Business ERP (₹90,000+) & Custom/White-label ERP (₹2,00,000+ / custom)',
      'REST/Webhook integrations for payment gateways, CRMs & accounting workflows',
      'Role-based permissions & branch-level operational visibility',
    ],
    technicalSpecs: [
      'Idempotent webhook/API sync with retry handling & audit logs',
      'Strict role-based access control (RBAC) across finance, ops & leadership',
      'Exportable reporting and structured GST/billing ledger readiness',
    ],
    value:
      'Less manual data entry, fewer stock or invoicing mismatches, and clear daily visibility.',
  },
  {
    id: 'ai-automation',
    code: 'AI & Automation',
    title: 'AI Assistants & Practical Workflow Automation',
    startingPrice: 'Business chatbots from ₹15,000 · Automation systems ₹40,000+',
    billingNote: 'One-time setup (+ API usage at actuals)',
    shortSummary:
      'Save hours every week by automating repetitive lead handling, customer replies, document checks, and app-to-app updates safely.',
    plainExample:
      'Example: Automatically reading website or WhatsApp enquiries, logging them into your CRM, alerting the right team member, and answering common policy questions accurately.',
    problem:
      'Many AI demos fail in real businesses because they invent answers or break silently when customer messages look unexpected.',
    approach:
      'We pair reliable rule-based workflow triggers (email, WhatsApp, webhooks, CRM updates) with bounded AI steps grounded strictly in your approved documents and human approval paths.',
    deliverables: [
      'Website & support chatbots (from ₹15,000) grounded in verified FAQs/policies',
      'End-to-end AI & workflow automation systems (₹40,000+) & custom AI (₹1,50,000+)',
      'WhatsApp, email, PDF extraction & CRM lead routing workflows',
      'Usage cost limits, rate controls & human-in-the-loop review paths',
    ],
    technicalSpecs: [
      'Bounded structured-output prompts paired with schema validation',
      'Serverless API orchestration with HTML/header sanitization & fallbacks',
      'Rate-limiting and clear auditability across automated actions',
    ],
    value:
      'Faster response times and less repetitive busywork without risking brand trust or runaway AI bills.',
  },
  {
    id: 'cloud-devops',
    code: 'Hosting & Infrastructure',
    title: 'Cloud Infrastructure, Security & Managed Hosting',
    startingPrice: 'Managed hosting & support retainers from ₹3,000/year',
    billingNote: 'Annual hosting/support plan or cloud setup sprint',
    shortSummary:
      'Keep your websites and business applications fast, secure over HTTPS, backed up, and cost-controlled without hiring in-house DevOps.',
    plainExample:
      'Example: Fixing broken sub-page reloads on cloud hosting, setting up automatic builds, hardening security headers, and keeping hosting costs lean.',
    problem:
      'Misconfigured buckets, expired SSLs, broken sub-route 403/404 errors, and oversized cloud instances cause downtime and surprise invoices.',
    approach:
      'We deploy cleanly across Cloudflare Workers, AWS S3/CloudFront, or right-sized VPS/cloud setups with automated builds, caching policies, and essential security headers.',
    deliverables: [
      'Managed hosting & technical support retainers (starting ₹3,000/year)',
      'Annual maintenance plans (starting ₹5,000/year)',
      'Cloud setup, CDN routing fixes (SPA 403 resolution) & SSL configuration',
      'Security header hardening, CI build checks & cloud bill review',
    ],
    technicalSpecs: [
      'CloudFront Viewer-Request routing + CSP/HSTS/nosniff header policies',
      'Zero-secret client builds + server-side Edge Workers',
      'Deterministic asset hashing & long-lived immutable edge caching',
    ],
    value:
      'Peace of mind that your site stays online, fast on Indian and global networks, and protected.',
  },
  {
    id: 'fractional-cto',
    code: 'CTO & Advisory',
    title: 'Technical Consulting, Founder Program & Fractional CTO',
    startingPrice: 'Founder Program from ₹999/mo · Enterprise CTO from ₹15,000/mo',
    billingNote: 'Monthly or annual advisory subscription (Cancel anytime)',
    shortSummary:
      'Get experienced technical leadership in your corner to choose the right stack, review external quotes, audit existing code, and guide growth.',
    plainExample:
      'Example: Helping a non-technical founder evaluate three agency proposals or giving a growing company monthly technical oversight without a ₹30L/year executive salary.',
    problem:
      'Without an experienced technical lead, founders and business owners struggle to judge whether quotes are fair, tools fit long-term goals, or codebases are maintainable.',
    approach:
      'Start with a free 20-minute consultation, then choose Founder Program support (from ₹999/month) or dedicated Enterprise CTO guidance (from ₹15,000/month) matching your stage.',
    deliverables: [
      'Founder Program (₹999 / ₹2,499 / ₹4,999 per month) — advisory, setup & support',
      'Enterprise CTO retainers (₹15,000 / ₹40,000 / ₹1,00,000 per month onwards)',
      'Build-vs-buy decisions, agency quote reviews & codebase audits',
      'Hiring guidance & phased execution roadmaps',
    ],
    technicalSpecs: [
      'Codebase health & dependency vulnerability assessments',
      'Architecture decision reviews, cost modeling & security posture checks',
      'Structured engineering onboarding & vendor acceptance criteria',
    ],
    value:
      'Better technology decisions before you commit time, hiring budgets, or large development spends.',
  },
];
