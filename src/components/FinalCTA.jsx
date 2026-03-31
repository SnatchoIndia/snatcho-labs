import { ArrowRight, Clock, Users, CheckCircle2 } from 'lucide-react';
import './FinalCTA.css';

export default function FinalCTA({ onBookConsultation }) {
  return (
    <section id="pricing" className="final-cta">
      <div className="final-cta-container">
        <p className="final-cta-label">Start building today</p>
        <h2 className="final-cta-title">
          Build smarter.<br />
          Spend less.<br />
          <span className="final-cta-accent">Launch faster.</span>
        </h2>
        <p className="final-cta-description">
          Book a free consultation and get clarity on your tech roadmap. If you're building something ambitious, we would love to help.
        </p>

        <div className="final-cta-buttons">
          <button
            onClick={onBookConsultation}
            className="cta-button-primary"
          >
            Book Free Consultation
            <ArrowRight className="arrow-icon" />
          </button>
          <a
            href="mailto:snatcholabs@snatchoindia.com"
            className="cta-button-secondary"
          >
            Contact Snatcho Labs
          </a>
        </div>

        {/* Trust signals */}
        <div className="trust-signals">
          {[
            'No long-term contracts',
            'Free first consultation',
            'Transparent pricing',
            'Cancel anytime',
          ].map((item) => (
            <div key={item} className="trust-signal-item">
              <CheckCircle2 className="trust-signal-icon" />
              {item}
            </div>
          ))}
        </div>

        {/* Scarcity */}
        <div className="scarcity-grid">
          <div className="scarcity-card">
            <div className="scarcity-icon-wrapper green">
              <Users className="scarcity-icon green" />
            </div>
            <div className="scarcity-content">
              <p className="scarcity-title">Founder Program</p>
              <p className="scarcity-subtitle">25 startups onboarded monthly</p>
            </div>
          </div>
          <div className="scarcity-card">
            <div className="scarcity-icon-wrapper blue">
              <Clock className="scarcity-icon blue" />
            </div>
            <div className="scarcity-content">
              <p className="scarcity-title">Enterprise Clients</p>
              <p className="scarcity-subtitle">5 enterprise clients monthly</p>
            </div>
          </div>
        </div>

        <p className="final-cta-footer">
          Selective client intake — we only take projects where we can deliver real value.
        </p>
      </div>
    </section>
  );
}

