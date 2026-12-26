import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame, Reveal } from '../components/motion/MotionPrimitives';
import { PricingShowcase } from '../components/pricing/PricingSection';
import { Section, Surface, Heading, Text, Button } from '../components/ui';
import { BILLING_MODELS_GUIDE } from '../data/pricing';
import { FAQ_CATEGORIES } from '../data/faq';
import { SITE_CONFIG } from '../data/site';
import './PricingPage.css';

const PRICING_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Pricing & Packages | Snatcho Labs',
  url: `${SITE_CONFIG.domain}/pricing`,
  description:
    'Transparent pricing for Snatcho Labs Founder Program subscriptions (from ₹999/month) and custom websites, dashboards, ERPs, AI automation, and CTO advisory.',
};

export default function PricingPage() {
  const pricingFaqs = FAQ_CATEGORIES.find((c) => c.category === 'Pricing & Process')?.questions || [];

  return (
    <Layout>
      <PageMeta
        title="Pricing & Packages"
        description="Explore Snatcho Labs Founder Program plans (from ₹999/month) and transparent starting ranges for business websites, custom software, ERPs, AI workflows, and CTO guidance."
        path="/pricing"
        schema={PRICING_SCHEMA}
      />

      <PageFrame>
        <Section surface="muted" spacing="default">
          <div className="pricing-hero">
            <span className="pricing-hero__eyebrow">Transparent Commercial Structure</span>
            <Heading level={1} size="display">
              Clear pricing upfront—built to avoid wasted spend.
            </Heading>
            <Text variant="lead">
              Whether you need affordable monthly guidance as an early founder or a fixed-scope
              proposal for a business website, custom ERP, or automation workflow, every engagement
              starts with a free 20-minute requirement conversation.
            </Text>
            <div className="pricing-hero__signals">
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> Free 20-min requirement consult
              </span>
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> No lock-in monthly contracts
              </span>
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> Build fees &amp; upkeep shown separately
              </span>
            </div>
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <PricingShowcase />
        </Section>

        <Section surface="muted" spacing="default">
          <Reveal>
            <div className="pricing-guide-head">
              <Heading level={2}>How subscriptions, build fees &amp; annual plans work</Heading>
              <Text variant="body">
                We separate ongoing advisory subscriptions, one-time software project fees, and
                annual infrastructure upkeep so you always know exactly what each rupee pays for.
              </Text>
            </div>
          </Reveal>

          <div className="pricing-guide-grid">
            {BILLING_MODELS_GUIDE.map((item) => (
              <Surface key={item.type} variant="outlined" padding="lg" className="pricing-guide-card">
                <Heading level={3} size="h4">
                  {item.type}
                </Heading>
                <p className="pricing-guide-applies">{item.appliesTo}</p>
                <p className="pricing-guide-copy">{item.howItWorks}</p>
                <p className="pricing-guide-excl">
                  <strong>Does not include:</strong> {item.doesNotInclude}
                </p>
              </Surface>
            ))}
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="pricing-faq-box">
            <Heading level={2}>Common questions about pricing</Heading>
            <div className="pricing-faq-grid">
              {pricingFaqs.map((item) => (
                <Surface key={item.question} variant="tinted" padding="md">
                  <Heading level={3} size="h4">
                    {item.question}
                  </Heading>
                  <p className="pricing-faq-ans">{item.answer}</p>
                </Surface>
              ))}
            </div>
          </div>
        </Section>

        <Section surface="deep-teal" spacing="default">
          <div className="pricing-bottom-cta" data-surface="dark">
            <div>
              <Heading level={2}>Not sure which option fits your stage?</Heading>
              <Text variant="body">
                Tell us what you are trying to build or automate in a free 20-minute call. We will
                recommend the leanest, most cost-effective starting point.
              </Text>
            </div>
            <div className="pricing-bottom-cta__actions">
              <Button
                as={Link}
                to="/contact"
                variant="emerald"
                size="lg"
                rightIcon={<ArrowRight size={16} />}
              >
                Book Free 20-Min Consultation
              </Button>
            </div>
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
