import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, ChevronDown, Clock } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame, Reveal } from '../components/motion/MotionPrimitives';
import { HeroJourneyPreview } from '../components/visuals/HeroJourneyPreview';
import { WorkflowComparison } from '../components/visuals/WorkflowComparison';
import { PricingShowcase } from '../components/pricing/PricingSection';
import { Section, Surface, Heading, Text, Button } from '../components/ui';
import {
  CUSTOMER_PATHWAYS,
  SITE_CONFIG,
  WHO_WE_WORK_WITH,
  WHY_PARTNER_POINTS,
} from '../data/site';
import { DELIVERY_PHASES } from '../data/approach';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faq';
import { getAllPublishedInsights } from '../lib/insights';
import './HomePage.css';

const HOME_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Snatcho Labs',
      url: SITE_CONFIG.domain,
      email: SITE_CONFIG.email,
      description: SITE_CONFIG.description,
    },
    {
      '@type': 'WebSite',
      name: 'Snatcho Labs',
      url: SITE_CONFIG.domain,
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

const HERO_CHECKS = [
  'Build what you actually need',
  'Avoid expensive rebuilds',
  'Launch on clear timelines',
  'Zero lock-in monthly plans',
];

export default function HomePage() {
  const [selectedPathId, setSelectedPathId] = useState(CUSTOMER_PATHWAYS[0].id);
  const [faqCategory, setFaqCategory] = useState(FAQ_CATEGORIES[0].category);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const activePathway =
    CUSTOMER_PATHWAYS.find((item) => item.id === selectedPathId) || CUSTOMER_PATHWAYS[0];

  const activeFaqGroup =
    FAQ_CATEGORIES.find((group) => group.category === faqCategory) || FAQ_CATEGORIES[0];

  const insights = getAllPublishedInsights().slice(0, 3);

  const handleFaqCategoryChange = (catName) => {
    setFaqCategory(catName);
    setOpenFaqIndex(0);
  };

  return (
    <Layout>
      <PageMeta
        title="Snatcho Labs | Approachable Technology & Software Partner"
        description={SITE_CONFIG.description}
        path="/"
        schema={HOME_SCHEMA}
      />

      <PageFrame>
        {/* 1. Welcoming Light Editorial Hero */}
        <Section surface="paper" spacing="spacious" className="home-hero">
          <div className="home-hero__grid">
            <div className="home-hero__copy">
              <span className="home-pill-badge">Founder-led business &amp; startup technology studio</span>
              <Heading level={1} size="display">
                Your startup’s tech team and business software partner—without the complexity.
              </Heading>
              <Text variant="lead">
                Snatcho Labs helps founders and growing businesses build websites, custom software,
                ERPs, and practical automation—explained in plain language with clear pricing upfront.
              </Text>

              <ul className="home-hero__checks">
                {HERO_CHECKS.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="home-hero__actions">
                <Button
                  as={Link}
                  to="/contact"
                  variant="emerald"
                  size="lg"
                  rightIcon={<ArrowRight size={16} />}
                >
                  Book Free 20-Min Consultation
                </Button>
                <Button as={Link} to="/pricing" variant="secondary" size="lg">
                  View Pricing &amp; Plans
                </Button>
              </div>
            </div>

            <div className="home-hero__visual">
              <HeroJourneyPreview />
            </div>
          </div>
        </Section>

        {/* 2. Customer Need Pathways (Plain Language Selector) */}
        <Section surface="muted" spacing="default" id="pathways">
          <Reveal>
            <div className="home-section-head">
              <span className="home-eyebrow">Start with your goal</span>
              <Heading level={2}>Tell us what you are trying to solve today.</Heading>
              <Text variant="body">
                Pick the statement that sounds most like you to see plain-English options, examples,
                and starting investment.
              </Text>
            </div>
          </Reveal>

          <div className="home-paths-shell">
            <div className="home-paths-nav" role="tablist" aria-label="Customer goals">
              {CUSTOMER_PATHWAYS.map((path, index) => {
                const isSelected = path.id === selectedPathId;
                return (
                  <button
                    key={path.id}
                    type="button"
                    role="tab"
                    id={`path-tab-${path.id}`}
                    aria-selected={isSelected}
                    aria-controls={`path-panel-${path.id}`}
                    onClick={() => setSelectedPathId(path.id)}
                    className={`home-path-tab ${isSelected ? 'is-selected' : ''}`}
                  >
                    <span className="home-path-tab__num tabular-nums">0{index + 1}</span>
                    <span className="home-path-tab__prompt">{path.prompt}</span>
                  </button>
                );
              })}
            </div>

            <Surface
              variant="outlined"
              padding="lg"
              role="tabpanel"
              id={`path-panel-${activePathway.id}`}
              aria-labelledby={`path-tab-${activePathway.id}`}
              className="home-path-panel"
            >
              <div className="home-path-panel__top">
                <p className="home-path-panel__price tabular-nums">{activePathway.priceHint}</p>
                <Heading level={3}>{activePathway.title}</Heading>
                <Text variant="lead">{activePathway.plainSummary}</Text>
              </div>

              <div className="home-path-panel__example">
                <strong>Common example:</strong> {activePathway.example}
              </div>

              <div className="home-path-panel__delivs">
                <p className="home-path-panel__deliv-label">What you walk away with</p>
                <ul>
                  {activePathway.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="home-path-panel__actions">
                <Button
                  as={Link}
                  to={`/contact?track=${activePathway.enquiryTrack}`}
                  variant="emerald"
                  size="md"
                  rightIcon={<ArrowRight size={15} />}
                >
                  Enquire About This Option
                </Button>
                <Button as={Link} to={activePathway.ctaTo} variant="secondary" size="md">
                  {activePathway.ctaLabel}
                </Button>
              </div>
            </Surface>
          </div>
        </Section>

        {/* 3. Before vs. After Visual Workflow Transformation */}
        <Section surface="paper" spacing="default">
          <Reveal>
            <div className="home-section-head">
              <span className="home-eyebrow">Why systems matter</span>
              <Heading level={2}>
                Move from scattered spreadsheets to clean, reliable workflows.
              </Heading>
              <Text variant="body">
                Toggle across common business bottlenecks to see how practical software removes
                daily manual chasing.
              </Text>
            </div>
          </Reveal>

          <WorkflowComparison />
        </Section>

        {/* 4. Transparent Pricing Preview */}
        <Section surface="muted" spacing="default" id="pricing-overview">
          <Reveal>
            <div className="home-section-head home-section-head--split">
              <div>
                <span className="home-eyebrow">Transparent Pricing</span>
                <Heading level={2}>
                  Affordable monthly plans for founders &amp; clear project ranges for businesses.
                </Heading>
                <Text variant="body">
                  Monthly advisory subscriptions and one-time custom software projects are clearly
                  separated so you never confuse ongoing guidance with build quotes.
                </Text>
              </div>
              <Button as={Link} to="/pricing" variant="secondary" rightIcon={<ArrowRight size={15} />}>
                Full Pricing &amp; Inclusions
              </Button>
            </div>
          </Reveal>

          <PricingShowcase compact />
        </Section>

        {/* 5. Who We Help & Simple 4-Step Process (Deep Teal Anchor Band) */}
        <Section surface="deep-teal" spacing="default" className="home-partner-band">
          <div data-surface="dark">
            <Reveal>
              <div className="home-section-head home-section-head--split">
                <div>
                  <span className="home-eyebrow home-eyebrow--dark">How We Work</span>
                  <Heading level={2}>Simple. Transparent. Effective.</Heading>
                  <Text variant="body">
                    From first conversation to confident launch—no unnecessary technical gates.
                  </Text>
                </div>
                <Button as={Link} to="/approach" variant="outline" rightIcon={<ArrowRight size={15} />}>
                  Engineering Methodology
                </Button>
              </div>
            </Reveal>

            <div className="home-process-grid">
              {DELIVERY_PHASES.map((phase) => (
                <Surface
                  key={phase.step}
                  variant="elevated-dark"
                  padding="md"
                  className="home-phase-card"
                >
                  <span className="home-phase-num tabular-nums">Step {phase.step}</span>
                  <Heading level={3} size="h4">
                    {phase.title}
                  </Heading>
                  <p className="home-phase-summary">{phase.summary}</p>
                </Surface>
              ))}
            </div>

            <div className="home-audiences">
              <div className="home-audiences__head">
                <Heading level={3}>Built for founders, firms, and operating businesses</Heading>
              </div>
              <div className="home-audiences__grid">
                {WHO_WE_WORK_WITH.map((group) => (
                  <div key={group.id} className="home-audience-item">
                    <h4>{group.title}</h4>
                    <p>{group.description}</p>
                    <div className="home-audience-tags">
                      {group.items.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 6. Why Snatcho Labs + Insights Knowledge Hub Preview */}
        <Section surface="paper" spacing="default">
          <Reveal>
            <div className="home-section-head">
              <span className="home-eyebrow">Why Businesses Choose Snatcho Labs</span>
              <Heading level={2}>We actively help you spend smarter.</Heading>
              <Text variant="body">
                Good technology should reduce friction and protect budget—not lock you into extra
                complexity you never asked for.
              </Text>
            </div>
          </Reveal>

          <div className="home-why-grid">
            {WHY_PARTNER_POINTS.map((point) => (
              <Surface key={point.code} variant="tinted" padding="lg" className="home-why-card">
                <span className="home-why-num tabular-nums">{point.code}</span>
                <Heading level={3} size="h4">
                  {point.title}
                </Heading>
                <p>{point.description}</p>
              </Surface>
            ))}
          </div>

          <div className="home-insights">
            <div className="home-section-head home-section-head--split">
              <div>
                <span className="home-eyebrow">Snatcho Labs Insights</span>
                <Heading level={2}>Practical guides before you invest.</Heading>
                <Text variant="body">
                  Honest breakdowns on website pricing, deciding between websites vs web apps, and
                  safe automation workflows.
                </Text>
              </div>
              <Button as={Link} to="/insights" variant="secondary" rightIcon={<ArrowRight size={15} />}>
                Explore All Insights
              </Button>
            </div>

            <div className="home-insights-grid">
              {insights.map((article) => (
                <Surface
                  key={article.slug}
                  variant="outlined"
                  padding="none"
                  className="home-ins-card"
                  interactive
                >
                  <Link to={`/insights/${article.slug}`} className="home-ins-img-wrap">
                    <img
                      src={article.featuredImage}
                      alt={article.imageAlt}
                      width="1024"
                      height="576"
                      className="home-ins-img"
                    />
                  </Link>
                  <div className="home-ins-body">
                    <div className="home-ins-meta">
                      <span className="home-ins-cat">{article.category}</span>
                      <span className="home-ins-time">
                        <Clock size={12} aria-hidden="true" />
                        {article.readingTime}
                      </span>
                    </div>
                    <Heading level={3} size="h4">
                      <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                    </Heading>
                    <p>{article.excerpt}</p>
                  </div>
                </Surface>
              ))}
            </div>
          </div>
        </Section>

        {/* 6b. Secondary Product Spotlight */}
        <Section surface="paper" spacing="compact" id="products">
          <Surface variant="outlined" padding="lg" className="home-product-spotlight">
            <div className="home-product-spotlight__copy">
              <span className="home-eyebrow">Free Utility · MIS Tool</span>
              <Heading level={2} size="h3">
                Generate a clean Excel MIS in minutes.
              </Heading>
              <Text variant="body">
                Upload your spreadsheet (Excel or CSV), confirm detected columns, preview KPIs &amp;
                checks, and download a formatted, macro-free MIS workbook with an optional PDF
                summary. No signup or API key required.
              </Text>
            </div>
            <Button
              as={Link}
              to="/products/analytics"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight size={15} />}
            >
              Open MIS Tool
            </Button>
          </Surface>
        </Section>

        {/* 7. Categorized FAQs */}
        <Section surface="muted" spacing="default" id="faq">
          <div className="home-faq-layout">
            <div className="home-faq-intro">
              <span className="home-eyebrow">Frequently Asked Questions</span>
              <Heading level={2}>Clear answers upfront.</Heading>
              <Text variant="body">
                Everything founders and businesses ask about pricing, cancellation terms, ownership,
                and getting started.
              </Text>
              <div className="home-faq-cats" role="tablist" aria-label="FAQ categories">
                {FAQ_CATEGORIES.map((group) => (
                  <button
                    key={group.category}
                    type="button"
                    role="tab"
                    aria-selected={faqCategory === group.category}
                    onClick={() => handleFaqCategoryChange(group.category)}
                    className={`home-faq-cat-btn ${faqCategory === group.category ? 'is-active' : ''}`}
                  >
                    {group.category}
                  </button>
                ))}
              </div>
            </div>

            <div className="home-faq-list">
              {activeFaqGroup.questions.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="home-faq-item">
                    <button
                      type="button"
                      className="home-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        className={`home-faq-chevron ${isOpen ? 'is-open' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div id={`faq-answer-${idx}`} className="home-faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 8. Final Welcoming CTA */}
        <Section surface="deep-teal" spacing="spacious" className="home-final-cta">
          <div className="home-final-cta__inner" data-surface="dark">
            <span className="home-eyebrow home-eyebrow--dark">Start with clarity</span>
            <Heading level={2} size="display">
              Build smarter. Spend less. Launch with confidence.
            </Heading>
            <Text variant="lead">
              Book a free 20-minute consultation to talk through your website, software idea, or
              workflow goals—or write directly to{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="home-final-email">
                {SITE_CONFIG.email}
              </a>
              .
            </Text>
            <div className="home-final-cta__actions">
              <Button
                as={Link}
                to="/contact"
                variant="emerald"
                size="lg"
                rightIcon={<ArrowRight size={16} />}
              >
                Book Free 20-Min Consultation
              </Button>
              <Button as={Link} to="/pricing" variant="outline" size="lg">
                Compare Plans &amp; Pricing
              </Button>
            </div>
            <p className="home-final-reassurance">
              Free initial requirement consultation · NDAs signed upon request · No lock-in monthly
              contracts
            </p>
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
