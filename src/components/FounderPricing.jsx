import React, { useState } from 'react';
import { Check, Zap, Star, Rocket, ArrowRight } from 'lucide-react';
import './FounderPricing.css';

const plans = [
  {
    name: 'Basic Plan',
    monthlyPrice: '₹999',
    yearlyPrice: '₹10,000',
    tagline: 'Perfect for idea stage founders.',
    popular: false,
    icon: Zap,
    colorClass: 'icon-gray',
    features: [
      'Pay 1st then avail',
      'Database Management',
      'Domain + Website Setup',
      '3-5 page website',
      'Basic hosting & form setup',
      'Personal Tech manager and Consultant',
    ],
  },
  {
    name: 'Standard Plan',
    monthlyPrice: '₹2,499',
    yearlyPrice: '₹25,000',
    tagline: 'For founders actively building.',
    popular: true,
    icon: Star,
    colorClass: 'icon-green',
    features: [
      'All benefits of Basic',
      'Payment gateway integration',
      'Webpage navigate assistant',
      '20% discount on extra services',
      'Preferential Tech Support',
      'Tech manager & Consultant',
    ],
  },
  {
    name: 'Premium Plan',
    monthlyPrice: '₹4,999',
    yearlyPrice: '₹50,000',
    tagline: 'For serious founders preparing launch.',
    popular: false,
    icon: Rocket,
    colorClass: 'icon-blue-purple',
    features: [
      'All benefits of Basic & Standard',
      'Preference in new tech launch',
      '35% discount on extra services',
      'Website chatbot',
      'Personalized Tech Support',
    ],
  },
];

export default function FounderPricing({ onBookConsultation }) {
  const [isMonthly, setIsMonthly] = useState(true);

  return (
    <section id="founder-program" className="fp-section">
      <div className="fp-container">
        <div className="fp-header">
          <p className="fp-overline">Founder Program</p>
          <h2 className="fp-title">CTO guidance without hiring a ₹30L/year CTO.</h2>
          <p className="fp-subtitle">
            Built to help early founders move fast without burning money.
          </p>
        </div>

        {/* Founding offer banner 
        <div className="fp-banner-wrapper">
          <div className="fp-banner">
            <p className="fp-banner-main">🎯 Founding Startup Offer — Limited to first 10 startups</p>
            <p className="fp-banner-sub">
              Special pricing for early adopters · Cancel anytime · No lock-in
            </p>
          </div>
        </div>
        */}

        {/* Toggle */}
        <div className="fp-toggle-wrapper">
          <div className="fp-toggle">
            <button 
              className={`fp-toggle-btn ${isMonthly ? 'active' : ''}`}
              onClick={() => setIsMonthly(true)}
            >
              Monthly
            </button>
            <button 
              className={`fp-toggle-btn ${!isMonthly ? 'active' : ''}`}
              onClick={() => setIsMonthly(false)}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="fp-grid">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`fp-card ${plan.popular ? 'fp-card-popular' : ''}`}
            >
              {plan.popular && <div className="fp-popular-tag">MOST POPULAR</div>}

              <div className="fp-card-content">
                <div className={`fp-icon-box ${plan.colorClass}`}>
                  <plan.icon size={20} className="text-white" />
                </div>

                <h3 className="fp-plan-name">{plan.name}</h3>
                <p className="fp-plan-tagline">{plan.tagline}</p>

                <div className="fp-price-section">
                  <div className="fp-price-row">
                    <div className="fp-price-box">
                      <span className="fp-price">
                        {isMonthly ? plan.monthlyPrice : plan.yearlyPrice}
                      </span>
                      <span className="fp-price-duration">
                        {isMonthly ? 'Monthly' : 'Yearly'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="fp-features-list">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="fp-feature-item">
                      <Check 
                        size={16} 
                        className={`fp-check-icon ${plan.popular ? 'check-green' : 'check-gray'}`} 
                      />
                      <span className={`fp-feature-text ${i === 0 && feature.includes('Everything') ? 'text-italic' : ''}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onBookConsultation}
                  className={`fp-btn ${plan.popular ? 'btn-primary' : 'btn-dark'}`}
                >
                  Get Started
                  <ArrowRight size={14} className="fp-btn-arrow" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="fp-footer-badges">
          {['Cancel anytime', 'No lock-in contracts', 'Founder friendly pricing', 'First 10 startups only'].map((badge) => (
            <span key={badge} className="fp-badge-item">
              <Check size={16} className="text-green" />
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}