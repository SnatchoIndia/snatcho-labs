import './TrustSection.css';
import { ShieldCheck, BadgeDollarSign, Rocket } from 'lucide-react';

export default function TrustSection() {
  const stats = [
    { value: '₹999', label: 'Starting price/month', sub: 'for Founder Program' },
    { value: '80%', label: 'Cost savings vs hiring', sub: 'a full-time team' },
    { value: '2 wks', label: 'Average launch time', sub: 'for landing pages' },
    { value: '0', label: 'Lock-in contracts', sub: 'cancel anytime' },
  ];

  const differentiators = [
    {
      icon: ShieldCheck,
      title: 'Not an agency. Not freelancers.',
      description: 'Your technology execution partner. We focus on long-term scalable solutions rather than just project delivery.',
    },
    {
      icon: BadgeDollarSign,
      title: 'We help you spend smarter.',
      description: 'We actively help you avoid unnecessary development costs, choose cost-efficient infrastructure, and build only what you actually need.',
    },
    {
      icon: Rocket,
      title: 'Startup-first thinking.',
      description: 'Snatcho Labs was born while building Snatcho — our own product. We understand founder challenges first-hand.',
    },
  ];

  return (
    <section className="trust-section">
      <div className="trust-container">
        
        {/* Stats row */}
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-sub">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Differentiators */}
        <div className="diff-header">
          <p className="diff-subtitle">Why we're different</p>
          <h2 className="diff-title">
            Most startups fail because of wrong tech decisions.
          </h2>
        </div>

        <div className="diff-grid">
          {differentiators.map((item, index) => (
            <div key={index} className="diff-card">
              <div className="diff-icon-wrapper">
                <item.icon className="diff-icon" />
              </div>
              <h3 className="diff-card-title">{item.title}</h3>
              <p className="diff-card-desc">{item.description}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
