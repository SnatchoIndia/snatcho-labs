import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame, Reveal } from '../components/motion/MotionPrimitives';
import { Section, Surface, Heading, Text, SpecLabel, Button, Badge } from '../components/ui';
import { CLIENT_PORTFOLIO_STATUS, INTERNAL_DEMONSTRATIONS } from '../data/work';
import './WorkPage.css';

export default function WorkPage() {
  return (
    <Layout>
      <PageMeta
        title="Internal Engineering & Reference Architectures"
        description="Inspect Snatcho Labs internal engineering systems and reference architectures. All demonstrations are transparently labeled as internal projects."
        path="/work"
      />

      <PageFrame>
        <Section surface="muted" spacing="default">
          <div className="sub-hero">
            <SpecLabel tone="accent">Internal Builds &amp; Reference Work</SpecLabel>
            <Heading level={1} size="display">
              Demonstrable architecture, transparently labeled.
            </Heading>
            <Text variant="lead">
              Below are internal Snatcho Labs engineering builds and reference architectures that
              illustrate how we structure real web platforms, operational tools, and AI workflows.
            </Text>
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="work-list">
            {INTERNAL_DEMONSTRATIONS.map((demo, idx) => (
              <Reveal key={demo.id} delay={idx * 0.05}>
                <Surface variant="outlined" padding="lg" className="work-card">
                  <div className="work-card__top">
                    <div className="work-card__meta">
                      <SpecLabel tone="accent">{demo.specCode}</SpecLabel>
                      <Badge variant="emerald">{demo.badge}</Badge>
                    </div>
                    <Heading level={2} size="h3">
                      {demo.title}
                    </Heading>
                    <Text variant="body">{demo.context}</Text>
                  </div>

                  <div className="work-card__details">
                    <div className="work-card__arch">
                      <SpecLabel tone="muted">ARCHITECTURAL IMPLEMENTATION</SpecLabel>
                      <ul>
                        {demo.architecture.map((point) => (
                          <li key={point}>
                            <Check size={15} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="work-card__stack">
                      <SpecLabel tone="muted">TECHNOLOGIES &amp; PATTERNS</SpecLabel>
                      <div className="work-stack-list">
                        {demo.stack.map((tech) => (
                          <Badge key={tech} variant="neutral">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Surface>
              </Reveal>
            ))}
          </div>

          <Surface variant="tinted" padding="lg" className="work-honesty-note">
            <div className="work-honesty-note__head">
              <Info size={18} aria-hidden="true" />
              <SpecLabel tone="accent">{CLIENT_PORTFOLIO_STATUS.statusLabel}</SpecLabel>
            </div>
            <Heading level={3}>{CLIENT_PORTFOLIO_STATUS.title}</Heading>
            <Text variant="body">{CLIENT_PORTFOLIO_STATUS.description}</Text>
            <div className="work-honesty-note__cta">
              <Button
                as={Link}
                to="/contact"
                variant="primary"
                size="md"
                rightIcon={<ArrowRight size={15} />}
              >
                Request a Technical Walkthrough
              </Button>
            </div>
          </Surface>
        </Section>
      </PageFrame>
    </Layout>
  );
}
