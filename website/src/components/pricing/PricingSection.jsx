import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MinusCircle, ArrowRight } from 'lucide-react';
import { FOUNDER_PLANS, ENTERPRISE_SOLUTIONS } from '../../data/pricing';
import { Surface, Heading, Text, Button, Badge } from '../ui';
import './PricingSection.css';

export function PricingShowcase({ compact = false }) {
  const [activeTrack, setActiveTrack] = useState('founder');
  const [isMonthly, setIsMonthly] = useState(true);

  return (
    <div className="ps-wrap">
      <div className="ps-track-bar" role="tablist" aria-label="Choose pricing track">
        <button
          type="button"
          role="tab"
          aria-selected={activeTrack === 'founder'}
          onClick={() => setActiveTrack('founder')}
          className={`ps-track-btn ${activeTrack === 'founder' ? 'is-active' : ''}`}
        >
          Founder Program (From ₹999/mo)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTrack === 'enterprise'}
          onClick={() => setActiveTrack('enterprise')}
          className={`ps-track-btn ${activeTrack === 'enterprise' ? 'is-active' : ''}`}
        >
          Websites, Software &amp; Enterprise (From ₹15,000)
        </button>
      </div>

      {activeTrack === 'founder' ? (
        <div id="founder-program" className="ps-founder">
          <div className="ps-founder__head">
            <div>
              <Heading level={compact ? 3 : 2}>
                CTO guidance &amp; starter setup without hiring a ₹30L/year CTO.
              </Heading>
              <Text variant="body">
                Ongoing monthly or yearly subscription for idea-stage and early founders. Cancel
                anytime with zero lock-in contracts.
              </Text>
            </div>

            <div className="ps-billing-toggle" role="group" aria-label="Billing interval">
              <button
                type="button"
                onClick={() => setIsMonthly(true)}
                className={`ps-bill-btn ${isMonthly ? 'is-active' : ''}`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsMonthly(false)}
                className={`ps-bill-btn ${!isMonthly ? 'is-active' : ''}`}
              >
                Yearly
              </button>
            </div>
          </div>

          <div className="ps-founder-grid">
            {FOUNDER_PLANS.map((plan) => (
              <Surface
                key={plan.id}
                variant={plan.popular ? 'elevated' : 'outlined'}
                padding="lg"
                className={`ps-plan-card ${plan.popular ? 'is-popular' : ''}`}
              >
                <div className="ps-plan-card__top">
                  <div className="ps-plan-card__badges">
                    <span className="ps-plan-type">{plan.billingCycleLabel}</span>
                    {plan.popular && <Badge tone="emerald">Most Popular</Badge>}
                  </div>
                  <Heading level={3} size="h3">
                    {plan.name}
                  </Heading>
                  <p className="ps-plan-tagline">{plan.tagline}</p>

                  <div className="ps-price-row">
                    <span className="ps-price-val tabular-nums">
                      {isMonthly ? plan.monthlyPrice : plan.yearlyPrice}
                    </span>
                    <span className="ps-price-unit">/{isMonthly ? 'month' : 'year'}</span>
                  </div>
                </div>

                <div className="ps-plan-section">
                  <p className="ps-list-label">Included in plan</p>
                  <ul className="ps-list">
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <Check size={15} className="ps-check-ok" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {!compact && (
                  <div className="ps-plan-section ps-plan-section--muted">
                    <p className="ps-list-label">Excluded / Scoped separately</p>
                    <ul className="ps-list ps-list--muted">
                      {plan.excludes.map((ex) => (
                        <li key={ex}>
                          <MinusCircle size={15} aria-hidden="true" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="ps-plan-for">
                      <strong>Best for:</strong> {plan.suitableFor}
                    </p>
                  </div>
                )}

                <div className="ps-plan-footer">
                  <Button
                    as={Link}
                    to={plan.ctaTo}
                    variant={plan.popular ? 'emerald' : 'secondary'}
                    size="md"
                    rightIcon={<ArrowRight size={15} />}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {plan.ctaLabel}
                  </Button>
                </div>
              </Surface>
            ))}
          </div>

          <p className="ps-footnote">
            Note: Founder Program monthly/yearly subscriptions cover consultation, starter setup, and
            support. Custom software, mobile apps, and multi-user ERPs are quoted separately based on
            project scope.
          </p>
        </div>
      ) : (
        <div id="enterprise-solutions" className="ps-enterprise">
          <div className="ps-enterprise__head">
            <Heading level={compact ? 3 : 2}>
              Clear starting ranges for custom websites, software, ERPs &amp; AI.
            </Heading>
            <Text variant="body">
              Most builds below are one-time project fees quoted after a free 20-minute scoping call.
              Ongoing CTO retainers (monthly) and hosting/maintenance (annual) are labeled clearly.
            </Text>
          </div>

          <div className="ps-ent-grid">
            {ENTERPRISE_SOLUTIONS.map((sol) => (
              <Surface key={sol.id} variant="outlined" padding="lg" className="ps-ent-card">
                <div className="ps-ent-card__head">
                  <span className="ps-billing-chip">{sol.billingType}</span>
                  <Heading level={3} size="h4">
                    {sol.title}
                  </Heading>
                  <p className="ps-ent-suitable">{sol.suitableFor}</p>
                </div>

                <ul className="ps-tier-list">
                  {sol.tiers.map((tier) => (
                    <li key={tier.label} className="ps-tier-row">
                      <span className="ps-tier-label">{tier.label}</span>
                      <span className="ps-tier-price tabular-nums">{tier.price}</span>
                    </li>
                  ))}
                </ul>

                {!compact && (
                  <div className="ps-ent-scope">
                    <p>
                      <strong>Included:</strong> {sol.included}
                    </p>
                    <p>
                      <strong>Excluded:</strong> {sol.excluded}
                    </p>
                  </div>
                )}

                <div className="ps-ent-footer">
                  <Button
                    as={Link}
                    to={`/contact?track=${sol.enquiryTrack}`}
                    variant="secondary"
                    size="sm"
                    rightIcon={<ArrowRight size={14} />}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Get Custom Quote
                  </Button>
                </div>
              </Surface>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
