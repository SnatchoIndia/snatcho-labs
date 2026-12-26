import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame, Reveal } from '../components/motion/MotionPrimitives';
import { ArchitectureBlueprint } from '../components/visuals/ArchitectureBlueprint';
import { Section, Surface, Heading, Text, SpecLabel, Button } from '../components/ui';
import { DELIVERY_PHASES, ENGINEERING_PRINCIPLES } from '../data/approach';
import './ApproachPage.css';

export default function ApproachPage() {
  return (
    <Layout>
      <PageMeta
        title="Engineering Approach & Methodology"
        description="How Snatcho Labs runs software discovery, scoping, system architecture, security-hardened development, testing, and ongoing cloud support."
        path="/approach"
      />

      <PageFrame>
        <Section surface="muted" spacing="default">
          <div className="sub-hero">
            <SpecLabel tone="accent">How We Deliver</SpecLabel>
            <Heading level={1} size="display">
              Predictable software delivery grounded in architecture.
            </Heading>
            <Text variant="lead">
              Reliable systems are not accidental. Our workflow separates discovery, system design,
              verified implementation, and operational handover so businesses maintain full clarity at
              every stage.
            </Text>
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="app-phases">
            {DELIVERY_PHASES.map((phase, idx) => (
              <Reveal key={phase.step} delay={idx * 0.05}>
                <div className="app-phase-row">
                  <div className="app-phase-row__index">
                    <SpecLabel tone="accent" className="tabular-nums">
                      STAGE {phase.step}
                    </SpecLabel>
                    <SpecLabel tone="muted">{phase.code}</SpecLabel>
                  </div>
                  <div className="app-phase-row__body">
                    <Heading level={2} size="h3">
                      {phase.title}
                    </Heading>
                    <Text variant="body">{phase.summary}</Text>
                    <div className="app-phase-row__tags">
                      {phase.outputs.map((out) => (
                        <span key={out} className="app-output-chip">
                          {out}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section surface="deep-teal" spacing="default">
          <div className="app-blueprint-wrap">
            <div className="app-blueprint-wrap__intro">
              <SpecLabel tone="accent">REFERENCE TOPOLOGY</SpecLabel>
              <Heading level={2}>Layered separation of concerns.</Heading>
              <Text variant="body">
                Every application we design establishes clear security and scaling boundaries between
                client interfaces, API services, relational data stores, and AI automation pipelines.
              </Text>
            </div>
            <ArchitectureBlueprint compact />
          </div>
        </Section>

        <Section surface="muted" spacing="default">
          <div className="app-principles-head">
            <SpecLabel tone="accent">OPERATING PRINCIPLES</SpecLabel>
            <Heading level={2}>Standards we enforce across every build.</Heading>
          </div>
          <div className="app-principles-grid">
            {ENGINEERING_PRINCIPLES.map((item) => (
              <Surface key={item.title} variant="outlined" padding="lg">
                <Heading level={3} size="h4">
                  {item.title}
                </Heading>
                <p className="app-principle-detail">{item.detail}</p>
              </Surface>
            ))}
          </div>

          <div className="app-cta-row">
            <Button
              as={Link}
              to="/contact"
              variant="emerald"
              size="lg"
              rightIcon={<ArrowRight size={16} />}
            >
              Schedule a Scoping Discussion
            </Button>
            <Button as={Link} to="/work" variant="outline" size="lg">
              Inspect Architecture Demos
            </Button>
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
