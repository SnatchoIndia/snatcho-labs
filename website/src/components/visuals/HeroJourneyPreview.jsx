import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Layers, Workflow, Database, ArrowRight, CheckCircle2 } from 'lucide-react';
import './HeroJourneyPreview.css';

const PREVIEW_TRACKS = [
  {
    id: 'website',
    label: 'Website',
    icon: Globe,
    headline: 'Business & Startup Website',
    priceRange: 'From ₹15,000 (one-time) · ₹999/mo starter setup',
    summary: 'Turn clear business positioning into a fast mobile website that brings customer enquiries.',
    stages: [
      { step: 'Free 20-min call & copy review', state: 'done' },
      { step: 'Custom responsive layout & mobile speed', state: 'done' },
      { step: 'Verified enquiry form & search setup', state: 'active' },
      { step: 'Live launch under your own domain', state: 'ready' },
    ],
    ctaLabel: 'See website packages',
    ctaTo: '/pricing#enterprise-solutions',
  },
  {
    id: 'app',
    label: 'App / SaaS',
    icon: Layers,
    headline: 'Custom Web App or Startup MVP',
    priceRange: 'Scoped builds from ₹80,000 onwards',
    summary: 'Launch Version 1 cleanly with logins, payments, and dashboards—ready to scale.',
    stages: [
      { step: 'Feature triage (build only what matters first)', state: 'done' },
      { step: 'Accounts, roles & payment gateway setup', state: 'done' },
      { step: 'Clean source code in your Git repository', state: 'active' },
      { step: 'Handover & optional growth retainer', state: 'ready' },
    ],
    ctaLabel: 'Explore product engineering',
    ctaTo: '/services#product-engineering',
  },
  {
    id: 'automation',
    label: 'Automation',
    icon: Workflow,
    headline: 'AI & Workflow Automation',
    priceRange: 'Chatbots from ₹15,000 · Workflows ₹40,000+',
    summary: 'Connect website forms, WhatsApp updates, billing tools, and support without extra hiring.',
    stages: [
      { step: 'Identify manual copy-paste bottlenecks', state: 'done' },
      { step: 'Set up rules, WhatsApp & email triggers', state: 'done' },
      { step: 'Add policy-grounded AI triage & fallbacks', state: 'active' },
      { step: 'Human review & reliable error handling', state: 'ready' },
    ],
    ctaLabel: 'See automation workflows',
    ctaTo: '/services#ai-automation',
  },
  {
    id: 'erp',
    label: 'CRM / ERP',
    icon: Database,
    headline: 'Dashboards & Business Systems',
    priceRange: 'Dashboards from ₹30,000 · Starter ERP from ₹40,000',
    summary: 'Replace scattered spreadsheets with one shared portal for orders, inventory, and billing.',
    stages: [
      { step: 'Map sales, stock & finance workflows', state: 'done' },
      { step: 'Role-based staff dashboards & approvals', state: 'done' },
      { step: 'Billing, GST & payment reconciliation flow', state: 'active' },
      { step: 'Branch visibility & reliable backups', state: 'ready' },
    ],
    ctaLabel: 'View ERP & portal pricing',
    ctaTo: '/pricing#enterprise-solutions',
  },
];

export function HeroJourneyPreview() {
  const [activeId, setActiveId] = useState('website');
  const activeTrack = PREVIEW_TRACKS.find((t) => t.id === activeId) || PREVIEW_TRACKS[0];

  return (
    <div className="hjp-wrap">
      <div className="hjp-card">
        <div className="hjp-card__top">
          <div>
            <p className="hjp-eyebrow">What are you looking to build?</p>
            <p className="hjp-sub">Select an outcome to preview scope &amp; starting investment</p>
          </div>
          <span className="hjp-pill">Clear scope</span>
        </div>

        <div className="hjp-tabs" role="tablist" aria-label="Solution preview categories">
          {PREVIEW_TRACKS.map((track) => {
            const Icon = track.icon;
            const selected = track.id === activeId;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(track.id)}
                className={`hjp-tab ${selected ? 'is-selected' : ''}`}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{track.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTrack.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="hjp-panel"
          >
            <div className="hjp-panel__head">
              <h2 className="hjp-panel__title">{activeTrack.headline}</h2>
              <p className="hjp-panel__price tabular-nums">{activeTrack.priceRange}</p>
            </div>
            <p className="hjp-panel__summary">{activeTrack.summary}</p>

            <ul className="hjp-stages">
              {activeTrack.stages.map((item, idx) => (
                <li key={item.step} className={`hjp-stage is-${item.state}`}>
                  <span className="hjp-stage__index tabular-nums">0{idx + 1}</span>
                  <span className="hjp-stage__text">{item.step}</span>
                  <CheckCircle2 size={15} className="hjp-stage__icon" aria-hidden="true" />
                </li>
              ))}
            </ul>

            <Link to={activeTrack.ctaTo} className="hjp-panel__cta">
              <span>{activeTrack.ctaLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="hjp-trust-strip">
        <div className="hjp-float">
          <span className="hjp-float__label">First consultation</span>
          <span className="hjp-float__value">Free 20-min scoping call</span>
        </div>
        <div className="hjp-float">
          <span className="hjp-float__label">Monthly Founder Plans</span>
          <span className="hjp-float__value">From ₹999/mo · No lock-in</span>
        </div>
      </div>
    </div>
  );
}
