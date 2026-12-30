/**
 * Build-time static HTML metadata generator for Snatcho Labs (no framework migration needed).
 *
 * Why this exists:
 * Cloudflare serves the single SPA index.html for every path, which meant non-JS crawlers
 * and AI search bots saw the homepage canonical on every sub-route ("canonical elsewhere").
 * This post-build step emits dist/<route>/index.html for every public route with its own:
 *   - <title>, <meta name="description">, <meta name="robots">
 *   - self-referencing <link rel="canonical">
 *   - Open Graph & Twitter tags (og:type="article" for Insights guides)
 *   - route-specific JSON-LD structured data
 * plus dist/404.html (with noindex) so Cloudflare Pages serves a real HTTP 404 on unknown paths.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const INSIGHTS_DIR = path.join(ROOT, 'src', 'content', 'insights');
const SITE_URL = 'https://labs.snatchoindia.com';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function extractFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const out = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
    out[key] = val;
  }
  return out;
}

const STATIC_PAGES = [
  {
    route: '/',
    title: 'Snatcho Labs | Approachable Technology & Software Partner',
    description:
      'Your startup tech team and business technology partner. Websites, web applications, ERPs, AI workflow automation, MIS Tool, and senior technical guidance with clear pricing.',
    ogType: 'website',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: 'Snatcho Labs',
          url: SITE_URL,
          email: 'labs@snatchoindia.com',
          logo: `${SITE_URL}/assets/snatcho-labs-dark.png`,
        },
        {
          '@type': 'WebSite',
          name: 'Snatcho Labs',
          url: SITE_URL,
        },
      ],
    },
  },
  {
    route: '/services',
    title: 'Services: Websites, Software, ERP & AI | Snatcho Labs',
    description:
      'Explore Snatcho Labs services in plain language: business websites, custom apps & SaaS, ERP/CRM systems, AI workflow automation, cloud DevOps, and Fractional CTO advisory.',
    ogType: 'website',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Snatcho Labs',
      url: `${SITE_URL}/services`,
      email: 'labs@snatchoindia.com',
      areaServed: 'India',
    },
  },
  {
    route: '/products/analytics',
    title: 'MIS Tool | Free Excel & CSV MIS Dashboard Generator | Snatcho Labs',
    description:
      'Upload your Excel or CSV spreadsheet to inspect columns, preview KPIs & reconciliation checks, and download a formatted macro-free MIS workbook with optional PDF summary.',
    ogType: 'website',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'MIS Tool by Snatcho Labs',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: `${SITE_URL}/products/analytics`,
      publisher: { '@type': 'Organization', name: 'Snatcho Labs', url: SITE_URL },
    },
  },
  {
    route: '/pricing',
    title: 'Pricing & Packages | Snatcho Labs',
    description:
      'Transparent starting ranges for Snatcho Labs Founder Program subscriptions and one-time website, dashboard, ERP, AI automation, and Fractional CTO engagements.',
    ogType: 'website',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Pricing & Packages',
      url: `${SITE_URL}/pricing`,
    },
  },
  {
    route: '/insights',
    title: 'Snatcho Labs Insights | Practical Technology Guides',
    description:
      'Practical guides, MIS tutorials, automation playbooks, and honest technology perspectives written for founders, SMEs, and operating teams.',
    ogType: 'website',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Snatcho Labs Insights',
      url: `${SITE_URL}/insights`,
    },
  },
  {
    route: '/approach',
    title: 'Engineering Approach & Methodology | Snatcho Labs',
    description:
      'How Snatcho Labs runs software discovery, architecture, development, QA testing, launch, and maintainable handover.',
    ogType: 'website',
    robots: 'index, follow',
    schema: null,
  },
  {
    route: '/work',
    title: 'Internal Builds & Reference Architectures | Snatcho Labs',
    description:
      'Inspect Snatcho Labs internal engineering systems and reference architectures, transparently labeled as internal projects.',
    ogType: 'website',
    robots: 'index, follow',
    schema: null,
  },
  {
    route: '/about',
    title: 'About Snatcho Labs | Engineering-Led Technology Partner',
    description:
      'Learn about Snatcho Labs—an independent, engineering-led technology solutions partner based in Navi Mumbai serving startups and established businesses.',
    ogType: 'website',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Snatcho Labs',
      url: `${SITE_URL}/about`,
    },
  },
  {
    route: '/contact',
    title: 'Contact & Free 20-Min Consultation | Snatcho Labs',
    description:
      'Start a project or request a free 20-minute technical scoping call with Snatcho Labs.',
    ogType: 'website',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Snatcho Labs',
      url: `${SITE_URL}/contact`,
    },
  },
  {
    route: '/privacy',
    title: 'Privacy Policy (Draft) | Snatcho Labs',
    description: 'Snatcho Labs B2B website and enquiry privacy notice (draft pending legal review).',
    ogType: 'website',
    robots: 'noindex, follow',
    schema: null,
  },
  {
    route: '/terms',
    title: 'Terms of Service (Draft) | Snatcho Labs',
    description: 'Snatcho Labs website terms of service (draft pending legal review).',
    ogType: 'website',
    robots: 'noindex, follow',
    schema: null,
  },
];

function injectMeta(template, page) {
  const canonicalUrl = `${SITE_URL}${page.route === '/' ? '/' : page.route}`;
  const imageUrl = page.image || DEFAULT_IMAGE;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(page.title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(page.description)}" />`,
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeAttr(page.robots)}" />`,
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeAttr(page.ogType)}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(page.title)}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(page.description)}" />`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(imageUrl)}" />`,
  );
  html = html.replace(
    /<meta property="twitter:title" content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:title" content="${escapeAttr(page.title)}" />`,
  );
  html = html.replace(
    /<meta property="twitter:description" content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:description" content="${escapeAttr(page.description)}" />`,
  );
  html = html.replace(
    /<meta property="twitter:image" content="[^"]*"\s*\/?>/i,
    `<meta property="twitter:image" content="${escapeAttr(imageUrl)}" />`,
  );

  // Strip any previous route json-ld before injecting fresh block
  html = html.replace(/<script id="sl-route-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>\s*/i, '');
  if (page.schema) {
    const jsonLd = `<script id="sl-route-jsonld" type="application/ld+json">${JSON.stringify(page.schema)}</script>\n`;
    html = html.replace('</head>', `  ${jsonLd}</head>`);
  }
  return html;
}

async function run() {
  const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
  const pages = [...STATIC_PAGES];

  const files = await fs.readdir(INSIGHTS_DIR);
  for (const file of files.filter((f) => f.endsWith('.md'))) {
    const raw = await fs.readFile(path.join(INSIGHTS_DIR, file), 'utf8');
    const fm = extractFrontmatter(raw);
    if (fm.published === 'false') continue;
    const slug = fm.slug || file.replace(/\.md$/, '');
    const title = (fm.seoTitle || fm.title || slug).includes('Snatcho Labs')
      ? fm.seoTitle || fm.title
      : `${fm.seoTitle || fm.title} | Snatcho Labs`;
    const image = fm.featuredImage
      ? fm.featuredImage.startsWith('http')
        ? fm.featuredImage
        : `${SITE_URL}${fm.featuredImage}`
      : DEFAULT_IMAGE;
    pages.push({
      route: `/insights/${slug}`,
      title,
      description: fm.metaDescription || fm.excerpt || '',
      ogType: 'article',
      robots: 'index, follow',
      image,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: fm.title || title,
            description: fm.metaDescription || fm.excerpt || '',
            image,
            datePublished: fm.publishedAt || '2026-11-30',
            dateModified: fm.updatedAt || fm.publishedAt || '2026-11-30',
            author: { '@type': 'Organization', name: fm.author || 'Snatcho Labs Editorial' },
            publisher: {
              '@type': 'Organization',
              name: 'Snatcho Labs',
              url: SITE_URL,
              logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/snatcho-labs-dark.png` },
            },
            mainEntityOfPage: `${SITE_URL}/insights/${slug}`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
              { '@type': 'ListItem', position: 3, name: fm.title || slug, item: `${SITE_URL}/insights/${slug}` },
            ],
          },
        ],
      },
    });
  }

  for (const page of pages) {
    const html = injectMeta(template, page);
    if (page.route === '/') {
      await fs.writeFile(path.join(DIST, 'index.html'), html, 'utf8');
    } else {
      const outDir = path.join(DIST, page.route.replace(/^\/+/, ''));
      await fs.mkdir(outDir, { recursive: true });
      await fs.writeFile(path.join(outDir, 'index.html'), html, 'utf8');
    }
  }

  // Emit true 404.html (Cloudflare Pages serves HTTP 404 with this body on unknown routes)
  const notFoundHtml = injectMeta(template, {
    route: '/404',
    title: 'Page Not Found | Snatcho Labs',
    description: 'The requested Snatcho Labs page could not be found.',
    ogType: 'website',
    robots: 'noindex, follow',
    schema: null,
  });
  await fs.writeFile(path.join(DIST, '404.html'), notFoundHtml, 'utf8');

  console.log(`Prerendered metadata for ${pages.length} routes + 404.html.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
