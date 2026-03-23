import React from 'react';
import { Brain, Wallet, Zap, TrendingUp, FileText, Cpu, Handshake, ShieldCheck } from 'lucide-react';
import './WhySection.css';

const reasons = [
  { icon: Brain, title: 'Founder mindset', description: 'We think like operators, not agencies. Built by founders who understand startup pressure.' },
  { icon: Wallet, title: 'Startup friendly pricing', description: 'Structured for bootstrapped founders. Affordable access to professional tech expertise.' },
  { icon: Cpu, title: 'AI-ready systems', description: 'All architectures are designed to integrate AI and automation from day one.' },
  { icon: Zap, title: 'Fast execution', description: 'Ship weeks faster with proven processes and an experienced execution team.' },
  { icon: FileText, title: 'Custom solutions', description: 'No one-size-fits-all templates. Every solution is designed around your workflow.' },
  { icon: Handshake, title: 'Long-term tech partner', description: 'We build relationships, not just projects. We are with you beyond the launch.' },
  { icon: ShieldCheck, title: 'Built by operators', description: 'Unlike traditional agencies, we focus on scalability, clarity, and cost efficiency.' },
  { icon: TrendingUp, title: 'Scale properly', description: 'All solutions are designed with scalability in mind. Start small, grow confidently.' },
];

export default function WhySection() {
  return (
    <section className="ws-section">
      <div className="ws-container">
        <div className="ws-header">
          <p className="ws-overline">Why choose us</p>
          <h2 className="ws-title">Why Snatcho Labs</h2>
          <p className="ws-subtitle">
            We combine startup thinking, technology expertise, and cost efficiency into one long-term partnership.
          </p>
        </div>

        <div className="ws-reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="ws-reason-card">
              <div className="ws-icon-wrapper">
                <reason.icon size={20} className="text-white" />
              </div>
              <h3 className="ws-reason-title">{reason.title}</h3>
              <p className="ws-reason-desc">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Cost efficiency callout */}
        <div className="ws-callout">
          <div className="ws-callout-grid">
            <div className="ws-callout-text">
              <p className="ws-callout-overline">Cost efficiency first</p>
              <h3 className="ws-callout-title">We actively help you spend smarter.</h3>
              <p className="ws-callout-desc">
                Our goal is not to sell more development. We help you avoid unnecessary development costs, 
                choose cost-efficient infrastructure, prevent expensive rebuilds, and build only what you actually need.
              </p>
            </div>
            
            <div className="ws-stats-grid">
              {[
                { label: 'Avoid unnecessary development', icon: '✗', type: 'negative' },
                { label: 'Choose cost-efficient infra', icon: '✓', type: 'positive' },
                { label: 'Prevent expensive rebuilds', icon: '✓', type: 'positive' },
                { label: 'Build only what you need', icon: '✓', type: 'positive' },
              ].map((item, i) => (
                <div key={i} className={`ws-stat-item ws-stat-${item.type}`}>
                  <span className="ws-stat-icon">{item.icon}</span>
                  <p className="ws-stat-label">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}