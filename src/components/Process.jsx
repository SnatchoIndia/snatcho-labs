import React from 'react';
import { MessageSquare, Lightbulb, Hammer, Rocket } from 'lucide-react';
import './Process.css';

const steps = [
  {
    step: '01',
    icon: MessageSquare,
    title: 'Tell us your requirement.',
    description: 'Share your vision, goals, and challenges in a free 20-minute consultation call. No technical knowledge needed.',
    colorClass: 'proc-bg-green',
  },
  {
    step: '02',
    icon: Lightbulb,
    title: 'We suggest best tech approach.',
    description: 'We create a clear technical roadmap tailored to your needs and budget. Practical, not over-engineered.',
    colorClass: 'proc-bg-blue',
  },
  {
    step: '03',
    icon: Hammer,
    title: 'We build or guide execution.',
    description: 'Choose between full development or hands-on technical guidance. We adapt to what works best for you.',
    colorClass: 'proc-bg-purple',
  },
  {
    step: '04',
    icon: Rocket,
    title: 'You scale with confidence.',
    description: 'Launch on solid foundations with ongoing support. Every solution is designed with scalability in mind.',
    colorClass: 'proc-bg-orange',
  },
];

export default function Process() {
  return (
    <section className="proc-section">
      <div className="proc-container">
        <div className="proc-header">
          <p className="proc-overline">How we work</p>
          <h2 className="proc-title">Simple. Transparent. Effective.</h2>
          <p className="proc-subtitle">
            From first conversation to confident scale — our process keeps things clear at every step.
          </p>
        </div>

        <div className="proc-grid">
          {steps.map((step, index) => (
            <div key={index} className="proc-step-wrapper">
              <div className="proc-card">
                <div className={`proc-icon-box ${step.colorClass}`}>
                  <step.icon size={28} className="text-white" />
                </div>
                <div className="proc-number">{step.step}</div>
                <h3 className="proc-step-title">{step.title}</h3>
                <p className="proc-step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Process summary */}
        <div className="proc-footer">
          <div className="proc-summary-pill">
            <span className="label">Simple process:</span>
            <span className="flow">Consultation → Requirement discussion → Proposal → Execution</span>
          </div>
        </div>
      </div>
    </section>
  );
}