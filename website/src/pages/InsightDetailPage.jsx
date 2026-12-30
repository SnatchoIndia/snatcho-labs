import { Fragment } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Calendar, ChevronRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame } from '../components/motion/MotionPrimitives';
import { Section, Surface, Heading, Text, Button } from '../components/ui';
import { getInsightBySlug, getAllPublishedInsights } from '../lib/insights';
import { SITE_CONFIG } from '../data/site';
import './InsightDetailPage.css';

function renderInlineFormatting(text) {
  const tokens = String(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('*') && token.endsWith('*')) {
      return <em key={idx}>{token.slice(1, -1)}</em>;
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return <code key={idx}>{token.slice(1, -1)}</code>;
    }
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const href = linkMatch[2];
      if (href.startsWith('/')) {
        return (
          <Link key={idx} to={href}>
            {linkMatch[1]}
          </Link>
        );
      }
      return (
        <a key={idx} href={href} target="_blank" rel="noopener noreferrer">
          {linkMatch[1]}
        </a>
      );
    }
    return <Fragment key={idx}>{token}</Fragment>;
  });
}

export default function InsightDetailPage() {
  const { slug } = useParams();
  const article = getInsightBySlug(slug);

  if (!article) {
    return (
      <Layout>
        <PageMeta
          title="Guide Not Found | Snatcho Labs Insights"
          description="The requested article could not be found."
          path={`/insights/${slug || ''}`}
          robots="noindex, follow"
        />
        <Section surface="paper" spacing="spacious">
          <div className="insd-notfound">
            <Heading level={1}>Article not found.</Heading>
            <Text variant="body">
              This guide may have moved or has not been published yet. Browse all available guides in
              Snatcho Labs Insights.
            </Text>
            <Button as={Link} to="/insights" variant="secondary" leftIcon={<ArrowLeft size={15} />}>
              Back to Snatcho Labs Insights
            </Button>
          </div>
        </Section>
      </Layout>
    );
  }

  const related = getAllPublishedInsights()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  const canonicalUrl = `${SITE_CONFIG.domain}/insights/${article.slug}`;
  const ogImageUrl = article.featuredImage.startsWith('http')
    ? article.featuredImage
    : `${SITE_CONFIG.domain}${article.featuredImage}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription || article.excerpt,
        image: ogImageUrl,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.domain,
        },
        mainEntityOfPage: canonicalUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_CONFIG.domain}/insights` },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <Layout>
      <PageMeta
        title={article.seoTitle}
        description={article.metaDescription}
        path={`/insights/${article.slug}`}
        image={ogImageUrl}
        ogType="article"
        schema={schema}
      />

      <PageFrame>
        <Section surface="muted" spacing="compact">
          <nav className="insd-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/insights">Insights</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span>{article.category}</span>
          </nav>

          <div className="insd-header">
            <span className="insd-cat">{article.category}</span>
            <Heading level={1} size="display">
              {article.title}
            </Heading>
            <Text variant="lead">{article.excerpt}</Text>

            <div className="insd-meta">
              <span>
                <Calendar size={14} aria-hidden="true" /> Published {article.publishedAt} (Updated{' '}
                {article.updatedAt})
              </span>
              <span>
                <Clock size={14} aria-hidden="true" /> {article.readingTime}
              </span>
              {article.author && <span>By {article.author}</span>}
            </div>
          </div>

          <div className="insd-cover-wrap">
            <img
              src={article.featuredImage}
              alt={article.imageAlt}
              width="1024"
              height="576"
              className="insd-cover"
            />
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="insd-layout">
            {article.toc.length > 0 && (
              <aside className="insd-toc" aria-label="Table of contents">
                <p className="insd-toc__title">In this guide</p>
                <ol>
                  {article.toc.map((entry) => (
                    <li key={entry.id}>
                      <a href={`#${entry.id}`}>{entry.text}</a>
                    </li>
                  ))}
                </ol>
              </aside>
            )}

            <article className="insd-prose">
              {article.blocks.map((block, index) => {
                if (block.type === 'heading') {
                  return block.level === 2 ? (
                    <h2 key={index} id={block.id}>
                      {block.text}
                    </h2>
                  ) : (
                    <h3 key={index} id={block.id}>
                      {block.text}
                    </h3>
                  );
                }

                if (block.type === 'paragraph') {
                  return <p key={index}>{renderInlineFormatting(block.text)}</p>;
                }

                if (block.type === 'callout') {
                  return (
                    <div key={index} className="insd-callout">
                      {renderInlineFormatting(block.text)}
                    </div>
                  );
                }

                if (block.type === 'blockquote') {
                  return <blockquote key={index}>{renderInlineFormatting(block.text)}</blockquote>;
                }

                if (block.type === 'list') {
                  const ListTag = block.ordered ? 'ol' : 'ul';
                  return (
                    <ListTag key={index}>
                      {block.items.map((item, idx) => (
                        <li key={idx}>{renderInlineFormatting(item)}</li>
                      ))}
                    </ListTag>
                  );
                }

                if (block.type === 'table') {
                  return (
                    <div key={index} className="insd-table-wrap">
                      <table>
                        <thead>
                          <tr>
                            {block.headers.map((head) => (
                              <th key={head}>{renderInlineFormatting(head)}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>{renderInlineFormatting(cell)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }

                return null;
              })}

              <Surface variant="dark" padding="lg" className="insd-cta-card" data-surface="dark">
                <div>
                  <Heading level={2} size="h3">
                    Need help applying this to your business?
                  </Heading>
                  <p>
                    Start with a free 20-minute conversation with Snatcho Labs to clarify scope,
                    options, and realistic pricing before committing budget.
                  </p>
                </div>
                <div className="insd-cta-actions">
                  <Button
                    as={Link}
                    to={article.ctaTo}
                    variant="emerald"
                    size="md"
                    rightIcon={<ArrowRight size={15} />}
                  >
                    {article.ctaLabel}
                  </Button>
                  <Button as={Link} to="/contact" variant="outline" size="md">
                    Book Free Call
                  </Button>
                </div>
              </Surface>
            </article>
          </div>
        </Section>

        {related.length > 0 && (
          <Section surface="muted" spacing="compact">
            <div className="insd-related-head">
              <Heading level={2} size="h3">
                More from Snatcho Labs Insights
              </Heading>
              <Link to="/insights" className="insd-all-link">
                All guides <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="insd-related-grid">
              {related.map((item) => (
                <Surface key={item.slug} variant="outlined" padding="md" className="insd-rel-card">
                  <span className="insd-cat">{item.category}</span>
                  <Heading level={3} size="h4">
                    <Link to={`/insights/${item.slug}`}>{item.title}</Link>
                  </Heading>
                  <p>{item.excerpt}</p>
                </Surface>
              ))}
            </div>
          </Section>
        )}
      </PageFrame>
    </Layout>
  );
}
