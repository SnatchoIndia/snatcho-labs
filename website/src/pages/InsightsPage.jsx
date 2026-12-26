import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame, Reveal } from '../components/motion/MotionPrimitives';
import { Section, Surface, Heading, Text, Button } from '../components/ui';
import { getAllPublishedInsights, INSIGHTS_CATEGORIES } from '../lib/insights';
import { INSIGHTS_BACKLOG } from '../content/insights/backlog';
import { SITE_CONFIG } from '../data/site';
import './InsightsPage.css';

const INSIGHTS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Snatcho Labs Insights',
  url: `${SITE_CONFIG.domain}/insights`,
  description:
    'Practical ideas, useful guides, and honest pricing and software perspectives on using technology to build better businesses.',
};

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const articles = getAllPublishedInsights();

  const visibleArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  return (
    <Layout>
      <PageMeta
        title="Snatcho Labs Insights | Practical Technology Guides"
        description="Practical ideas, pricing breakdowns, and clear guides on business websites, web applications, ERPs, and AI workflow automation."
        path="/insights"
        schema={INSIGHTS_SCHEMA}
      />

      <PageFrame>
        <Section surface="muted" spacing="default">
          <div className="ins-hero">
            <span className="ins-eyebrow">Snatcho Labs Insights · Knowledge Centre</span>
            <Heading level={1} size="display">
              Practical guides, MIS tutorials &amp; honest perspectives on business technology.
            </Heading>
            <Text variant="lead">
              Original analysis, spreadsheet and automation playbooks, industry commentary with
              source attribution, and real engineering learnings—written in plain language for
              founders and operating teams.
            </Text>

            <div className="ins-filters" role="tablist" aria-label="Filter articles by category">
              {INSIGHTS_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`ins-filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          {visibleArticles.length > 0 ? (
            <div className="ins-grid">
              {visibleArticles.map((article, idx) => (
                <Reveal key={article.slug} delay={idx * 0.05}>
                  <Surface variant="outlined" padding="none" className="ins-card" interactive>
                    <Link to={`/insights/${article.slug}`} className="ins-card__img-link">
                      <img
                        src={article.featuredImage}
                        alt={article.imageAlt}
                        width="1024"
                        height="576"
                        loading="lazy"
                        decoding="async"
                        className="ins-card__img"
                      />
                    </Link>
                    <div className="ins-card__body">
                      <div className="ins-card__meta">
                        <span className="ins-cat-badge">{article.category}</span>
                        <span className="ins-read-time">
                          <Clock size={13} aria-hidden="true" />
                          {article.readingTime}
                        </span>
                      </div>

                      <Heading level={2} size="h3">
                        <Link to={`/insights/${article.slug}`} className="ins-card__title-link">
                          {article.title}
                        </Link>
                      </Heading>

                      <p className="ins-card__excerpt">{article.excerpt}</p>

                      <div className="ins-card__footer">
                        <span className="ins-date">Updated {article.updatedAt}</span>
                        <Link to={`/insights/${article.slug}`} className="ins-read-more">
                          <span>Read guide</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </Surface>
                </Reveal>
              ))}
            </div>
          ) : (
            <Surface variant="tinted" padding="lg" className="ins-empty">
              <BookOpen size={24} aria-hidden="true" />
              <Heading level={2} size="h4">
                More guides in “{selectedCategory}” are in our upcoming queue.
              </Heading>
              <Text variant="body">
                We publish deeply researched guides rather than shallow filler articles. View all
                currently published cornerstone guides or inspect our planned queue below.
              </Text>
              <Button type="button" variant="secondary" onClick={() => setSelectedCategory('All')}>
                Show Published Guides ({articles.length})
              </Button>
            </Surface>
          )}
        </Section>

        <Section surface="muted" spacing="default">
          <div className="ins-backlog-head">
            <Heading level={2}>Upcoming Editorial Roadmap</Heading>
            <Text variant="body">
              Seven practical guides prioritized next based on common questions from startup
              founders and growing businesses.
            </Text>
          </div>

          <div className="ins-backlog-grid">
            {INSIGHTS_BACKLOG.map((topic) => (
              <Surface key={topic.priority} variant="outlined" padding="md" className="ins-backlog-item">
                <span className="ins-cat-badge">{topic.category}</span>
                <Heading level={3} size="h4">
                  {topic.title}
                </Heading>
                <p className="ins-backlog-meta">
                  <strong>Audience:</strong> {topic.intendedReader}
                </p>
                <Link to={topic.targetServiceRoute} className="ins-read-more">
                  <span>Related capability</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </Surface>
            ))}
          </div>
        </Section>

        <Section surface="deep-teal" spacing="default">
          <div className="sub-cta-banner" data-surface="dark">
            <div>
              <Heading level={2}>Have a specific technology question for your business?</Heading>
              <Text variant="body">
                Bring your website, app, ERP, or automation question to a free 20-minute scoping
                call—we respond honestly even if the best answer is to keep things simple.
              </Text>
            </div>
            <Button
              as={Link}
              to="/contact"
              variant="emerald"
              size="lg"
              rightIcon={<ArrowRight size={16} />}
            >
              Book Free Consultation
            </Button>
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
