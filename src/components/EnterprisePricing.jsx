import React from 'react';
import { Globe, LayoutDashboard, Database, Sparkles, UserCog, Server, ArrowRight } from 'lucide-react';
import './EnterprisePricing.css';

const solutions = [
  {
    icon: Globe,
    title: 'Website Development',
    tiers: [
      { label: 'Professional business websites', price: 'Starting ₹15,000' },
      { label: 'Advanced websites', price: '₹35,000 onwards' },
      { label: 'Custom web applications', price: '₹80,000 onwards' },
    ],
    colorClass: 'ep-bg-blue',
  },
  {
    icon: LayoutDashboard,
    title: 'Business Dashboards & Internal Systems',
    tiers: [
      { label: 'Business dashboards', price: 'Starting ₹30,000' },
      { label: 'Advanced analytics systems', price: '₹75,000 onwards' },
      { label: 'Enterprise workflow platforms', price: '₹1,00,000 onwards' },
    ],
    colorClass: 'ep-bg-violet',
  },
  {
    icon: Database,
    title: 'ERP & White-Label Systems',
    tiers: [
      { label: 'Starter ERP systems', price: 'Starting ₹40,000' },
      { label: 'Business ERP deployments', price: '₹90,000 onwards' },
      { label: 'Custom ERP platforms', price: '₹2,00,000 onwards' },
      { label: 'White-label ERP deployment', price: 'Custom pricing' },
    ],
    colorClass: 'ep-bg-orange',
  },
  {
    icon: Sparkles,
    title: 'AI & Automation Solutions',
    tiers: [
      { label: 'Business chatbots', price: 'Starting ₹15,000' },
      { label: 'AI automation systems', price: '₹40,000 onwards' },
      { label: 'Custom AI solutions', price: '₹1,50,000 onwards' },
    ],
    colorClass: 'ep-bg-pink',
  },
  {
    icon: UserCog,
    title: 'CTO as a Service (Enterprise)',
    tiers: [
      { label: 'Startup CTO guidance', price: 'Starting ₹15,000/month' },
      { label: 'Growth CTO support', price: '₹40,000/month onwards' },
      { label: 'Partner CTO engagement', price: '₹1,00,000/month onwards' },
    ],
    colorClass: 'ep-bg-gray',
  },
  {
    icon: Server,
    title: 'Hosting & Maintenance',
    tiers: [
      { label: 'Managed hosting', price: 'Starting ₹3,000/year' },
      { label: 'Maintenance plans', price: '₹5,000/year onwards' },
      { label: 'Technical support retainers', price: '₹3,000/year onwards' },
    ],
    colorClass: 'ep-bg-cyan',
  },
];

export default function EnterprisePricing({ onBookConsultation }) {
  return (
    <section id="enterprise" className="ep-section">
      <div className="ep-container">
        <div className="ep-header">
          <p className="ep-overline">Enterprise Solutions</p>
          <h2 className="ep-title">Technology Solutions for Serious Businesses</h2>
          <p className="ep-subtitle">
            For businesses that need reliable, scalable execution. Custom-built for your requirements.
          </p>
        </div>

        <div className="ep-grid">
          {solutions.map((solution, index) => (
            <div key={index} className="ep-card">
              <div className="ep-card-body">
                <div className={`ep-icon-container ${solution.colorClass}`}>
                  <solution.icon size={20} className="text-white" />
                </div>
                <h3 className="ep-solution-title">{solution.title}</h3>

                <div className="ep-tier-list">
                  {solution.tiers.map((tier, i) => (
                    <div key={i} className="ep-tier-row">
                      <span className="ep-tier-label">{tier.label}</span>
                      <span className="ep-tier-price">{tier.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ep-card-footer">
                <button onClick={onBookConsultation} className="ep-quote-btn">
                  Get Custom Quote
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="ep-cta-banner">
          <div className="ep-cta-content">
            <p className="ep-cta-overline">Enterprise — Start the right way</p>
            <h3 className="ep-cta-title">Free 20-minute requirement consultation before any quote.</h3>
            <p className="ep-cta-desc">
              We always suggest the most cost-efficient architecture. No inflated scope. No unnecessary development.
            </p>
          </div>
          <div className="ep-cta-action">
            <button onClick={onBookConsultation} className="ep-consult-btn">
              Book Free Consultation
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}