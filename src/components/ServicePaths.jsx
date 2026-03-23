import React from 'react';
import { motion } from 'framer-motion'; // Ensure you use 'framer-motion'
import { Users, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import './ServicePaths.css';

export default function ServicePaths() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="sp-section">
      <div className="sp-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="sp-header"
        >
          <p className="sp-overline">How we work with you</p>
          <h2 className="sp-title">Two ways to work with Snatcho Labs</h2>
          <p className="sp-subtitle">
            Whether you're an early founder or a scaling business, we have the right model for you.
          </p>
        </motion.div>

        <div className="sp-grid">
          {/* Founder Program */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="sp-card sp-card-founder"
          >
            <div className="sp-blob" />
            <div className="sp-icon-wrapper icon-green">
              <Users size={24} />
            </div>
            <div className="sp-badge-outline badge-green">
              <span>Starting from ₹999/month</span>
            </div>
            <h3 className="sp-card-title">Founder Program</h3>
            <p className="sp-card-desc">
              Affordable access to expert tech guidance. CTO-level thinking without a ₹30L/year hire.
            </p>

            <p className="sp-label">For</p>
            <div className="sp-features-grid">
              {['Student founders', 'Early startups', 'Bootstrap builders', 'Incubation startups'].map((item) => (
                <div key={item} className="sp-feature-item">
                  <CheckCircle2 size={14} className="text-green" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="sp-tag-group">
              {['Cancel anytime', 'No lock-in', 'Founder friendly'].map((badge) => (
                <span key={badge} className="sp-tag">{badge}</span>
              ))}
            </div>

            <button onClick={() => scrollTo('founder-program')} className="sp-btn btn-green">
              Explore Founder Plans
              <ArrowRight size={16} />
            </button>
          </motion.div>

          {/* Enterprise */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="sp-card sp-card-enterprise"
          >
            <div className="sp-blob blob-blue" />
            <div className="sp-blob blob-purple" />
            <div className="sp-icon-wrapper icon-blue">
              <Building2 size={24} />
            </div>
            <div className="sp-badge-outline badge-blue">
              <span>Project-based pricing</span>
            </div>
            <h3 className="sp-card-title text-white">Enterprise Solutions</h3>
            <p className="sp-card-desc text-gray">
              For companies building serious tech infrastructure. Custom, scalable, enterprise-grade solutions.
            </p>

            <p className="sp-label text-gray">For</p>
            <div className="sp-features-grid">
              {['Businesses', 'Corporates', 'Agencies', 'Scaling startups'].map((item) => (
                <div key={item} className="sp-feature-item">
                  <CheckCircle2 size={14} className="text-blue" />
                  <span className="text-gray-light">{item}</span>
                </div>
              ))}
            </div>

            <div className="sp-tag-group">
              {['Custom quotes', 'NDA signed', 'Free 20-min consult'].map((badge) => (
                <span key={badge} className="sp-tag tag-dark">{badge}</span>
              ))}
            </div>

            <button onClick={() => scrollTo('enterprise')} className="sp-btn btn-white">
              View Enterprise Pricing
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}