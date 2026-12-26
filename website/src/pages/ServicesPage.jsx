import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame, Reveal } from '../components/motion/MotionPrimitives';
import { Section, Surface, Heading, Text, Button } from '../components/ui';
import { SERVICE_PILLARS } from '../data/services';
import { SITE_CONFIG } from '../data/site';
import './ServicesPage.css';

const SERVICES_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Snatcho Labs',
  url: `${SITE_CONFIG.domain}/services`,
  email: SITE_CONFIG.email,
  areaServed: 'Global',
  serviceType: SERVICE_PILLARS.map((item) => item.title),
};

export default function ServicesPage() {
  return (
    <Layout>
      <PageMeta
        title="Services: Websites, Custom Software, ERPs, AI & CTO Advisory"
        description="Explore Snatcho Labs services in plain language with transparent starting prices, real business examples, and detailed technical specifications."
        path="/services"
        schema={SERVICES_SCHEMA}
      />

      <PageFrame>
        <Section surface="muted" spacing="default">
          <div className="sub-hero">
            <span className="svc-eyebrow">Practical Capabilities</span>
            <Heading level={1} size="display">
              Technology services explained in plain business terms.
            </Heading>
            <Text variant="lead">
              Start with clear outcomes and starting pricing—then open the technical specification
              panel on any service whenever your engineering team wants deeper detail.
            </Text>
            <nav className="svc-anchor-nav" aria-label="Jump to service category">
              {SERVICE_PILLARS.map((pillar) => (
                <a key={pillar.id} href={`#${pillar.id}`} className="svc-anchor-pill">
                  <span>{pillar.code}</span>
                </a>
              ))}
            </nav>
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="svc-list">
            {SERVICE_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 0.04}>
                <article id={pillar.id} className="svc-item">
                  <div className="svc-item__header">
                    <div className="svc-item__badges">
                      <span className="svc-eyebrow">{pillar.code}</span>
                      <span className="svc-price-chip tabular-nums">{pillar.startingPrice}</span>
                    </div>
                    <Heading level={2}>{pillar.title}</Heading>
                    <Text variant="lead">{pillar.shortSummary}</Text>
                    <p className="svc-example-banner">{pillar.plainExample}</p>
                  </div>

                  <div className="svc-item__grid">
                    <Surface variant="tinted" padding="md">
                      <p className="svc-card-label">What slows businesses down</p>
                      <p className="svc-item__copy">{pillar.problem}</p>
                    </Surface>

                    <Surface variant="tinted" padding="md">
                      <p className="svc-card-label">How Snatcho Labs handles it</p>
                      <p className="svc-item__copy">{pillar.approach}</p>
                    </Surface>

                    <Surface variant="outlined" padding="md">
                      <p className="svc-card-label svc-card-label--accent">Included deliverables</p>
                      <ul className="svc-item__deliverables">
                        {pillar.deliverables.map((deliv) => (
                          <li key={deliv}>
                            <Check size={15} aria-hidden="true" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </Surface>

                    <Surface variant="dark" padding="md" data-surface="dark">
                      <p className="svc-card-label svc-card-label--dark">Why it pays off</p>
                      <p className="svc-item__value">{pillar.value}</p>
                      <Link to={`/contact`} className="svc-inline-link">
                        Discuss scope &amp; quote ({pillar.billingNote}) →
                      </Link>
                    </Surface>
                  </div>

                  {pillar.technicalSpecs && (
                    <details className="svc-tech-drawer">
                      <summary>
                        <span>For technical evaluators: architecture &amp; implementation standards</span>
                        <ChevronDown size={16} aria-hidden="true" />
                      </summary>
                      <ul>
                        {pillar.technicalSpecs.map((spec) => (
                          <li key={spec}>{spec}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section surface="muted" spacing="default">
          <div className="sub-cta-banner">
            <div>
              <Heading level={2}>Unsure which service fits best?</Heading>
              <Text variant="body">
                Compare exact starter plans on our Pricing page or book a free 20-minute requirement
                conversation to map out the simplest first step.
              </Text>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Button
                as={Link}
                to="/contact"
                variant="emerald"
                size="lg"
                rightIcon={<ArrowRight size={16} />}
              >
                Book Free 20-Min Call
              </Button>
              <Button as={Link} to="/pricing" variant="secondary" size="lg">
                View All Pricing
              </Button>
            </div>
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
