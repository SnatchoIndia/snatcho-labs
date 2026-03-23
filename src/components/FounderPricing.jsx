import React from 'react';
import { Check, Zap, Star, Rocket, ArrowRight } from 'lucide-react';
import './FounderPricing.css';

const plans = [
  {
    name: 'Starter Founder',
    price: '₹999',
    offerPrice: '₹599',
    period: '/month',
    tagline: 'Perfect for idea stage founders.',
    popular: false,
    icon: Zap,
    colorClass: 'icon-gray',
    features: [
      'Monthly CTO consultation',
      'Tech roadmap guidance',
      'Hosting & domain guidance',
      'Basic website setup support',
      'Database structure guidance',
      'Basic analytics setup',
      'SEO starter support',
      'Email support',
    ],
    bonuses: [
      'Free startup tech checklist',
      'Free analytics dashboard template',
      'Free SEO starter kit',
    ],
  },
  {
    name: 'Builder',
    price: '₹2,499',
    offerPrice: '₹1,999',
    period: '/month',
    tagline: 'For founders actively building.',
    popular: true,
    icon: Star,
    colorClass: 'icon-green',
    features: [
      'Everything in Starter, plus:',
      'Payment gateway integration guidance',
      'Website navigation bot',
      'Product architecture support',
      'Vendor selection support',
      '2 consulting calls monthly',
      'Priority support',
      'Tech documentation templates',
    ],
    bonuses: [
      'Free contact form integration',
      '20% discount on build services',
    ],
  },
  {
    name: 'Launch Partner',
    price: '₹4,999',
    offerPrice: '₹4,500',
    period: '/month',
    tagline: 'For serious founders preparing launch.',
    popular: false,
    icon: Rocket,
    colorClass: 'icon-blue-purple',
    features: [
      'Everything in Builder, plus:',
      'Weekly CTO consulting',
      'MVP architecture planning',
      'Personalized tech strategy',
      'Website chatbot integration',
      'Launch readiness planning',
      'Priority support',
      'Growth tech planning',
    ],
    bonuses: [
      '35% discount on build services',
      'Monthly CTO strategy session',
      'Infrastructure planning guide',
    ],
  },
];

export default function FounderPricing({ onBookConsultation }) {
  const calculateSavings = (price, offer) => {
    const p = parseInt(price.replace(/[₹,]/g, ''));
    const o = parseInt(offer.replace(/[₹,]/g, ''));
    return p - o;
  };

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

        {/* Founding offer banner */}
        <div className="fp-banner-wrapper">
          <div className="fp-banner">
            <p className="fp-banner-main">🎯 Founding Startup Offer — Limited to first 10 startups</p>
            <p className="fp-banner-sub">
              Special pricing for early adopters · Cancel anytime · No lock-in
            </p>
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
                    <span className="fp-old-price">{plan.price}</span>
                    <span className="fp-new-price">{plan.offerPrice}</span>
                    <span className="fp-period">{plan.period}</span>
                  </div>
                  <p className="fp-savings">
                    Save ₹{calculateSavings(plan.price, plan.offerPrice)} per month
                  </p>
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

                {plan.bonuses.length > 0 && (
                  <div className="fp-bonus-box">
                    <p className="fp-bonus-label">Bonuses included</p>
                    {plan.bonuses.map((bonus, i) => (
                      <p key={i} className="fp-bonus-item">
                        <span className="fp-dot">•</span> {bonus}
                      </p>
                    ))}
                  </div>
                )}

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