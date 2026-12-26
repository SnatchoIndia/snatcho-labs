import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame } from '../components/motion/MotionPrimitives';
import { Section, Surface, Heading, Text, SpecLabel, Button } from '../components/ui';
import { SITE_CONFIG } from '../data/site';
import './AboutPage.css';

const PARTNER_CATEGORIES = [
  {
    title: 'Startup Founders & Product Teams',
    detail: 'Early-stage, bootstrapped, and non-technical founders needing structured MVP architecture and technical leadership.',
  },
  {
    title: 'Growing SMEs & Operational Businesses',
    detail: 'Service, retail, logistics, and manufacturing teams replacing manual spreadsheets with tailored internal software.',
  },
  {
    title: 'Professional Firms & Consultancies',
    detail: 'Advisory, financial, legal, and consulting practices requiring custom client portals, dashboards, and automation.',
  },
  {
    title: 'Agencies & Technology Partners',
    detail: 'Organizations needing reliable backend, web application, or cloud architecture execution.',
  },
];

export default function AboutPage() {
  return (
    <Layout>
      <PageMeta
        title="About Snatcho Labs"
        description="Learn about Snatcho Labs—an independent, engineering-led technology solutions provider serving startups and established businesses."
        path="/about"
      />

      <PageFrame>
        <Section surface="muted" spacing="default">
          <div className="sub-hero">
            <SpecLabel tone="accent">About Snatcho Labs</SpecLabel>
            <Heading level={1} size="display">
              Built on one simple belief: good ideas deserve right-sized technology.
            </Heading>
            <Text variant="lead">
              Snatcho Labs gives startups and growing businesses straightforward technology execution
              and guidance—clear communication, transparent pricing, and durable engineering without
              agency overhead.
            </Text>
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="about-grid">
            <div className="about-narrative">
              <SpecLabel tone="accent">IDENTITY &amp; MISSION</SpecLabel>
              <Heading level={2}>Focused strictly on B2B &amp; startup engineering.</Heading>
              <Text variant="body">
                Snatcho Labs operates as a dedicated technology solutions and engineering studio
                based in {SITE_CONFIG.location}, serving clients remotely across India and
                globally.
              </Text>
              <Text variant="body">
                Too many software projects fail not because ideas are weak, but because foundational
                technology decisions—data modeling, security, scope discipline, and infrastructure
                cost—are treated as afterthoughts. Our work centers on getting those fundamentals
                right from day one.
              </Text>
            </div>

            <Surface variant="dark" padding="lg" className="about-commitments">
              <SpecLabel tone="accent">HOW WE WORK</SpecLabel>
              <Heading level={3}>Operating Commitments</Heading>
              <ul>
                <li>Clear scoping and realistic delivery timelines before development starts</li>
                <li>Clean, maintainable source code with full client ownership</li>
                <li>Honest architectural advice, including when simpler off-the-shelf tools fit better</li>
                <li>Confidentiality and NDA readiness prior to reviewing proprietary workflows</li>
              </ul>
            </Surface>
          </div>
        </Section>

        <Section surface="muted" spacing="default">
          <div className="about-partners-head">
            <SpecLabel tone="accent">WHO WE PARTNER WITH</SpecLabel>
            <Heading level={2}>Organizations at every stage of technical maturity.</Heading>
          </div>
          <div className="about-partners-grid">
            {PARTNER_CATEGORIES.map((cat) => (
              <Surface key={cat.title} variant="outlined" padding="lg">
                <Heading level={3} size="h4">
                  {cat.title}
                </Heading>
                <p className="about-partner-detail">{cat.detail}</p>
              </Surface>
            ))}
          </div>
          <div className="about-cta-row">
            <Button
              as={Link}
              to="/contact"
              variant="emerald"
              size="lg"
              rightIcon={<ArrowRight size={16} />}
            >
              Get in Touch with Snatcho Labs
            </Button>
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
