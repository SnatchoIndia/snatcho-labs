/**
 * Commercial pricing & packaging recovered from Snatcho Labs baseline (commit 4b40603),
 * organized cleanly to separate recurring subscriptions, one-time build projects, and
 * annual hosting/maintenance plans without fabricating unapproved figures.
 */

export const BILLING_MODELS_GUIDE = [
  {
    type: 'Monthly / Annual Subscription',
    appliesTo: 'Founder Program & Enterprise CTO Guidance',
    howItWorks:
      'Predictable ongoing advisory, website setup/maintenance, and technical management support. Cancel anytime with zero lock-in contracts.',
    doesNotInclude: 'Full multi-screen custom software builds or ERP projects (scoped separately as one-time projects).',
  },
  {
    type: 'One-Time Project Fee',
    appliesTo: 'Websites, Custom Web Apps, Dashboards, ERPs & Automations',
    howItWorks:
      'Quoted in stages after our free 20-minute requirement consultation based on exact pages, features, and integrations required.',
    doesNotInclude: 'Ongoing third-party cloud bills, domain renewals, or SMS/WhatsApp/AI API usage charges.',
  },
  {
    type: 'Annual Upkeep Plan',
    appliesTo: 'Managed Hosting, Maintenance & Support Retainers',
    howItWorks:
      'Covers reliable deployment upkeep, security updates, routine checks, and baseline support after launch.',
    doesNotInclude: 'Major new product modules or large architectural rewrites.',
  },
];

export const FOUNDER_PLANS = [
  {
    id: 'basic',
    name: 'Basic Plan',
    monthlyPrice: '₹999',
    yearlyPrice: '₹10,000',
    billingCycleLabel: 'Subscription (Cancel anytime)',
    tagline: 'Perfect for idea-stage founders.',
    popular: false,
    suitableFor: 'Student founders, early startups, and bootstrap builders validating an initial presence.',
    features: [
      'Pay 1st then avail',
      'Database Management',
      'Domain + Website Setup',
      '3–5 page website',
      'Basic hosting & form setup',
      'Personal Tech manager and Consultant',
    ],
    excludes: [
      'Custom web application / SaaS product engineering (quoted separately)',
      'Third-party domain purchase fees or paid external API bills',
    ],
    limitations: 'Advisory, baseline 3–5 page web setup, and technical direction only; does not cover custom multi-role apps.',
    ctaLabel: 'Start with Basic Plan',
    ctaTo: '/contact?track=founder-basic',
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    monthlyPrice: '₹2,499',
    yearlyPrice: '₹25,000',
    billingCycleLabel: 'Subscription (Cancel anytime)',
    tagline: 'For founders actively building.',
    popular: true,
    suitableFor: 'Early startups accepting online payments and growing customer enquiries.',
    features: [
      'All benefits of Basic',
      'Payment gateway integration',
      'Webpage navigate assistant',
      '20% discount on extra services',
      'Preferential Tech Support',
      'Tech manager & Consultant',
    ],
    excludes: [
      'Full custom software or native mobile app development',
      'Payment gateway transaction charges & GST compliance filings',
    ],
    limitations: 'Extra development beyond plan scope receives 20% member discount once scoped separately.',
    ctaLabel: 'Choose Standard Plan',
    ctaTo: '/contact?track=founder-standard',
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    monthlyPrice: '₹4,999',
    yearlyPrice: '₹50,000',
    billingCycleLabel: 'Subscription (Cancel anytime)',
    tagline: 'For serious founders preparing launch.',
    popular: false,
    suitableFor: 'Pre-launch and incubated startups automating early visitor support alongside advisory.',
    features: [
      'All benefits of Basic & Standard',
      'Preference in new tech launch',
      '35% discount on extra services',
      'Website chatbot',
      'Personalized Tech Support',
    ],
    excludes: [
      'Full multi-tenant SaaS or custom ERP platforms (scoped as dedicated builds)',
      'High-volume third-party AI model or messaging gateway token costs',
    ],
    limitations: 'Includes standard website chatbot integration; extra scoped engineering receives 35% member discount.',
    ctaLabel: 'Apply for Premium Plan',
    ctaTo: '/contact?track=founder-premium',
  },
];

export const ENTERPRISE_SOLUTIONS = [
  {
    id: 'websites',
    title: 'Website Development',
    billingType: 'One-Time Project Fee',
    suitableFor: 'Businesses, CA/law firms, clinics, and startups needing a credible online storefront or web platform.',
    tiers: [
      { label: 'Professional business websites', price: 'Starting ₹15,000' },
      { label: 'Advanced websites', price: '₹35,000 onwards' },
      { label: 'Custom web applications', price: '₹80,000 onwards' },
    ],
    included: 'Custom UI, responsive layouts, enquiry forms, search engine essentials, and clean handover.',
    excluded: 'Domain purchase renewals, third-party SaaS subscriptions, and separate post-launch feature additions.',
    enquiryTrack: 'web-saas',
  },
  {
    id: 'dashboards',
    title: 'Business Dashboards & Internal Systems',
    billingType: 'One-Time Project Fee',
    suitableFor: 'Operations teams outgrowing multi-sheet Excel files and needing shared permissions and reporting.',
    tiers: [
      { label: 'Business dashboards', price: 'Starting ₹30,000' },
      { label: 'Advanced analytics systems', price: '₹75,000 onwards' },
      { label: 'Enterprise workflow platforms', price: '₹1,00,000 onwards' },
    ],
    included: 'Role-based logins, operational data tables, export/reporting views, and cloud setup.',
    excluded: 'Ongoing cloud hosting bills or paid third-party BI seat licenses.',
    enquiryTrack: 'erp-crm-integrations',
  },
  {
    id: 'erp',
    title: 'ERP & White-Label Systems',
    billingType: 'One-Time Project Fee',
    suitableFor: 'Growing SMEs, multi-branch operators, and accounting/inventory-heavy organizations.',
    tiers: [
      { label: 'Starter ERP systems', price: 'Starting ₹40,000' },
      { label: 'Business ERP deployments', price: '₹90,000 onwards' },
      { label: 'Custom ERP platforms', price: '₹2,00,000 onwards' },
      { label: 'White-label ERP deployment', price: 'Custom pricing' },
    ],
    included: 'Modular deployment across inventory, billing/bookkeeping, CRM, approvals, and user roles.',
    excluded: 'Local accounting audit sign-offs, on-site server hardware, and external SMS/WhatsApp usage credits.',
    enquiryTrack: 'erp-crm-integrations',
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation Solutions',
    billingType: 'One-Time Project Fee',
    suitableFor: 'Teams spending hours weekly on manual enquiry replies, invoice data entry, or repetitive syncs.',
    tiers: [
      { label: 'Business chatbots', price: 'Starting ₹15,000' },
      { label: 'AI automation systems', price: '₹40,000 onwards' },
      { label: 'Custom AI solutions', price: '₹1,50,000 onwards' },
    ],
    included: 'Workflow architecture, fallback safety rules, API/WhatsApp wiring, and validation testing.',
    excluded: 'Direct LLM token billing or official WhatsApp Business API messaging charges paid to providers.',
    enquiryTrack: 'ai-automation',
  },
  {
    id: 'enterprise-cto',
    title: 'CTO as a Service (Enterprise)',
    billingType: 'Monthly Retainer',
    suitableFor: 'Funded startups and non-technical leadership managing development vendors or internal devs.',
    tiers: [
      { label: 'Startup CTO guidance', price: 'Starting ₹15,000/month' },
      { label: 'Growth CTO support', price: '₹40,000/month onwards' },
      { label: 'Partner CTO engagement', price: '₹1,00,000/month onwards' },
    ],
    included: 'System architecture governance, hiring/vendor evaluation, sprint reviews, and code audits.',
    excluded: 'Full-time embedded coding labor from multiple engineers (billed as separate project/team capacity).',
    enquiryTrack: 'fractional-cto',
  },
  {
    id: 'hosting-maintenance',
    title: 'Hosting & Maintenance',
    billingType: 'Annual Plan',
    suitableFor: 'Businesses wanting dependable site/app upkeep without maintaining an in-house DevOps engineer.',
    tiers: [
      { label: 'Managed hosting', price: 'Starting ₹3,000/year' },
      { label: 'Maintenance plans', price: '₹5,000/year onwards' },
      { label: 'Technical support retainers', price: '₹3,000/year onwards' },
    ],
    included: 'SSL/CDN monitoring, routine dependency health checks, uptime supervision, and minor content fixes.',
    excluded: 'Major new software features or sudden enterprise-scale AWS/Cloud traffic overages.',
    enquiryTrack: 'cloud-devops',
  },
];
