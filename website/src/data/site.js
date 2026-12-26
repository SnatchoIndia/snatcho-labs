export const SITE_CONFIG = {
  name: 'Snatcho Labs',
  tagline: 'Approachable technology. Serious engineering.',
  domain: 'https://labs.snatchoindia.com',
  email: 'labs@snatchoindia.com',
  location: 'Navi Mumbai, India',
  description:
    'Your startup tech team and business technology partner. Websites, web applications, ERPs, AI workflow automation, and senior technical guidance with clear pricing.',
};

export const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'MIS Tool', to: '/products/analytics' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Insights', to: '/insights' },
  { label: 'Approach', to: '/approach' },
  { label: 'About', to: '/about' },
];

export const CUSTOMER_PATHWAYS = [
  {
    id: 'website',
    prompt: 'I need a website',
    title: 'Business & Startup Websites',
    plainSummary:
      'Clear, mobile-ready websites that explain what your business does, rank well on search engines, and bring in genuine customer enquiries.',
    priceHint: 'Business builds from ₹15,000 · Founder setup from ₹999/mo',
    example: 'Corporate sites, clinic or CA firm sites, product landing pages',
    deliverables: [
      'Clean responsive design built around your business copy',
      'Contact forms routed directly to your business email',
      'Basic search engine setup (titles, sitemap, speed)',
    ],
    ctaLabel: 'Explore Web Services',
    ctaTo: '/services#web-saas',
    enquiryTrack: 'web-saas',
  },
  {
    id: 'app-saas',
    prompt: 'I want to build an app or software',
    title: 'Custom Apps, MVPs & SaaS Products',
    plainSummary:
      'Turn an idea into a working product people can sign up for, pay cleanly, and rely on—without rebuilding everything six months later.',
    priceHint: 'Custom web applications starting ₹80,000 onwards',
    example: 'Customer booking apps, B2B SaaS portals, multi-user web platforms',
    deliverables: [
      'Clear product scope and milestone roadmap before coding',
      'User logins, dashboards, and Razorpay or Stripe billing setup',
      'Full source code ownership in your repository',
    ],
    ctaLabel: 'Explore App Engineering',
    ctaTo: '/services#product-engineering',
    enquiryTrack: 'custom-software-mvp',
  },
  {
    id: 'automation',
    prompt: 'I want to automate my business',
    title: 'Practical AI & Workflow Automation',
    plainSummary:
      'Stop copying data manually between WhatsApp, spreadsheets, emails, and billing tools. Connect the software you already use reliably.',
    priceHint: 'Business chatbots from ₹15,000 · Automation systems ₹40,000+',
    example: 'WhatsApp enquiry follow-ups, invoice extraction, lead routing to CRM',
    deliverables: [
      'Automated lead capture and follow-up flows',
      'Reliable webhook bridges and approval alerts with fallback safety',
      'Practical chatbots grounded in your real business policies',
    ],
    ctaLabel: 'Explore Automation',
    ctaTo: '/services#ai-automation',
    enquiryTrack: 'ai-automation',
  },
  {
    id: 'business-system',
    prompt: 'I need a custom business system',
    title: 'ERP, CRM & Internal Portals',
    plainSummary:
      'Replace fragile multi-tab spreadsheets and scattered chat updates with one shared portal for orders, inventory, billing, or approvals.',
    priceHint: 'Dashboards from ₹30,000 · Starter ERP from ₹40,000',
    example: 'Multi-branch inventory, client portals, bookkeeping & Tally-linked dashboards',
    deliverables: [
      'Custom dashboards aligned to how your staff actually work',
      'Role-based permissions for owners, sales, operations, and finance',
      'Clean integrations across GST invoicing, payments, and existing tools',
    ],
    ctaLabel: 'Explore Business Systems',
    ctaTo: '/services#enterprise-systems',
    enquiryTrack: 'erp-crm-integrations',
  },
  {
    id: 'guidance',
    prompt: 'I need technical guidance',
    title: 'Founder Program & CTO Guidance',
    plainSummary:
      'Make smart technology decisions without paying ₹30L/year for a full-time CTO—whether you are choosing tools, checking vendor quotes, or planning your MVP.',
    priceHint: 'Founder Program from ₹999/mo · Enterprise CTO from ₹15,000/mo',
    example: 'Non-technical founders validating scope, growing businesses auditing existing code',
    deliverables: [
      'Practical advice on what to build vs. buy off the shelf',
      'Review of agency quotes, timelines, and architecture risks',
      'Free 20-minute initial requirement call before any commitment',
    ],
    ctaLabel: 'Compare Plans & Pricing',
    ctaTo: '/pricing',
    enquiryTrack: 'fractional-cto',
  },
];

export const WHO_WE_WORK_WITH = [
  {
    id: 'founders',
    title: 'Founders & Startups',
    description: 'Early ideas, student founders, incubated teams, and SaaS builders launching responsibly.',
    items: ['Student founders', 'Early stage startups', 'Bootstrap founders', 'Non-technical founders'],
  },
  {
    id: 'firms',
    title: 'Professional Firms',
    description: 'Practice websites, client document portals, and workflow systems for advisory businesses.',
    items: ['CA firms', 'Law firms', 'Financial consultants', 'Asset managers'],
  },
  {
    id: 'businesses',
    title: 'Operating Businesses',
    description: 'Practical digital storefronts, inventory tools, and B2B ordering portals built to reduce manual work.',
    items: ['Service businesses', 'E-commerce & D2C brands', 'Retail & distributors', 'Manufacturing & logistics'],
  },
  {
    id: 'growth',
    title: 'Growth Companies',
    description: 'Teams moving beyond spreadsheets and disconnected apps into unified dashboards and automation.',
    items: ['Scaling startups', 'Multi-branch operations', 'Teams needing automation', 'Legacy transitions'],
  },
  {
    id: 'partners',
    title: 'Partners & Agencies',
    description: 'Dependable behind-the-scenes engineering execution for consulting and creative teams.',
    items: ['Marketing agencies', 'IT service providers', 'Independent consultants', 'Hardware integrators'],
  },
  {
    id: 'organisations',
    title: 'Organisations',
    description: 'Portals, member directories, and digital infrastructure for institutions and incubators.',
    items: ['Educational institutions', 'Startup communities', 'Incubators', 'Industry associations'],
  },
];

export const ENGAGEMENT_TRACKS = [
  {
    id: 'startups',
    label: 'For Startups & Early Founders',
    title: 'Founder Program & MVP Execution',
    audience: 'Idea-stage founders, bootstrapped builders, and non-technical teams',
    summary:
      'Affordable technical direction from ₹999/month plus right-sized MVP delivery—helping you avoid costly rebuilds and hire only when ready.',
    outcomes: [
      'Free 20-minute initial requirement call before you spend anything',
      'Clear guidance on what to build now vs. postpone until traction',
      'Website, domain, and basic form setup included in Founder Program',
      'Cancel anytime — zero lock-in contracts',
    ],
    ctaLabel: 'Explore Founder Plans',
    ctaTo: '/pricing#founder-program',
  },
  {
    id: 'enterprise',
    label: 'For Growing & Established Businesses',
    title: 'Custom Software, ERP & Business Automation',
    audience: 'SMEs, professional firms, D2C brands, and scaling organizations',
    summary:
      'Custom websites, internal portals, ERP/CRM systems, and workflow automation scoped around your exact business workflow.',
    outcomes: [
      'Transparent starting ranges across websites, dashboards, ERPs, and AI',
      'Full NDA protection prior to reviewing operational workflows or data',
      'Clear separation of one-time build fees and optional hosting/support',
      'Systems designed so your internal team owns clean, maintainable code',
    ],
    ctaLabel: 'View Business & Enterprise Pricing',
    ctaTo: '/pricing#enterprise-solutions',
  },
];

export const WHY_PARTNER_POINTS = [
  {
    code: '01',
    title: 'Spend Smarter, Not More',
    description:
      'Our goal is not to sell unnecessary complexity. We help you pick affordable infrastructure, buy off-the-shelf tools when they already fit, and custom-build only where it creates clear value.',
  },
  {
    code: '02',
    title: 'Plain Language First, Technical Depth Ready',
    description:
      'You never need technical fluency to work with us. When your engineering team wants deep architecture specs, security policies, and code audits, those details are ready too.',
  },
  {
    code: '03',
    title: 'Full Ownership & No Lock-In',
    description:
      'Monthly advisory plans can be cancelled anytime, and custom builds live cleanly in your repositories and cloud accounts without proprietary traps.',
  },
  {
    code: '04',
    title: 'Realistic Timelines & Clear Pricing',
    description:
      'Every project begins with a free 20-minute requirement conversation followed by an honest written scope distinguishing build fees, hosting, and support.',
  },
];
