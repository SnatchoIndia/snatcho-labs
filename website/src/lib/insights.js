/**
 * Zero-dependency Markdown + Frontmatter content loader for Snatcho Labs Insights.
 * Future articles only require adding a `.md` file under `src/content/insights/`
 * with `published: true` in frontmatter — routing, TOC, and `sitemap.xml` update cleanly.
 */

export const INSIGHTS_CATEGORIES = [
  'All',
  'MIS, Excel & BI',
  'Business Technology',
  'Web Development & Software',
  'AI & Business Automation',
  'Digital Transformation',
  'Industry News & Commentary',
  'Product Tutorials',
  'Startup & Product Engineering',
  'Enterprise Systems',
  'Case Studies & Learnings',
];

function slugifyHeading(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw };
  }

  const frontmatterBlock = match[1];
  const content = match[2].trim();
  const data = {};

  for (const line of frontmatterBlock.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    let value = trimmed.slice(colonIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (value === 'true') data[key] = true;
    else if (value === 'false') data[key] = false;
    else data[key] = value;
  }

  return { data, content };
}

export function estimateReadingTime(markdown) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*_`>|[\]()-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(2, Math.ceil(words / 195))} min read`;
}

export function parseMarkdownBlocks(markdown) {
  const lines = markdown.split(/\r?\n/);
  const blocks = [];
  const toc = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Headings (## and ###)
    const headingMatch = trimmed.match(/^(#{2,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      const id = slugifyHeading(text);
      blocks.push({ type: 'heading', level, id, text });
      if (level === 2) {
        toc.push({ id, text });
      }
      i += 1;
      continue;
    }

    // Callout / Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      const joined = quoteLines.join(' ').trim();
      const labelMatch = joined.match(/^\[!(NOTE|TIP|IMPORTANT)\]\s*(.*)$/);
      if (labelMatch) {
        blocks.push({ type: 'callout', tone: labelMatch[1], text: labelMatch[2] });
      } else {
        blocks.push({ type: 'blockquote', text: joined });
      }
      continue;
    }

    // Markdown table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|?[\s:|-]+\|?$/.test(lines[i + 1].trim())) {
      const parseRow = (rowLine) =>
        rowLine
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(trimmed);
      i += 2; // Skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    // Paragraph (collect consecutive plain lines)
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^#{2,3}\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
    }
  }

  return { blocks, toc };
}

const rawArticles = import.meta.glob('../content/insights/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export function getAllPublishedInsights() {
  return Object.entries(rawArticles)
    .map(([filePath, raw]) => {
      const { data, content } = parseFrontmatter(raw);
      if (data.published === false) return null;
      const fallbackSlug = filePath.split('/').pop().replace(/\.md$/, '');
      const { blocks, toc } = parseMarkdownBlocks(content);
      return {
        title: data.title || 'Untitled Insight',
        slug: data.slug || fallbackSlug,
        excerpt: data.excerpt || '',
        category: data.category || 'Business Technology',
        author: data.author || '',
        publishedAt: data.publishedAt || '2026-11-30',
        updatedAt: data.updatedAt || data.publishedAt || '2026-11-30',
        featuredImage: data.featuredImage || '/og-image.png',
        imageAlt: data.imageAlt || data.title || 'Snatcho Labs Insights illustration',
        readingTime: data.readingTime || estimateReadingTime(content),
        seoTitle: data.seoTitle || `${data.title} | Snatcho Labs Insights`,
        metaDescription: data.metaDescription || data.excerpt || '',
        ctaLabel: data.ctaLabel || 'Discuss Your Requirements',
        ctaTo: data.ctaTo || '/contact',
        readerProfile: data.readerProfile || '',
        searchIntent: data.searchIntent || '',
        blocks,
        toc,
      };
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export function getInsightBySlug(slug) {
  return getAllPublishedInsights().find((article) => article.slug === slug) || null;
}
