import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const INSIGHTS_DIR = path.join(ROOT, 'src', 'content', 'insights');
const SITEMAP_OUT = path.join(ROOT, 'public', 'sitemap.xml');
const SITE_URL = 'https://labs.snatchoindia.com';

// Only canonical, indexable, public pages belong in sitemap.xml.
// Draft legal pages (/privacy, /terms) are excluded until formal legal review finishes.
const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly', lastmod: '2026-12-31' },
  { path: '/services', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-31' },
  { path: '/products/analytics', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-31' },
  { path: '/pricing', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-31' },
  { path: '/insights', priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-31' },
  { path: '/approach', priority: '0.8', changefreq: 'monthly', lastmod: '2026-12-31' },
  { path: '/work', priority: '0.7', changefreq: 'monthly', lastmod: '2026-12-31' },
  { path: '/about', priority: '0.8', changefreq: 'monthly', lastmod: '2026-12-31' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-31' },
];

function extractFrontmatterFields(raw) {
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

async function generateSitemap() {
  const files = await fs.readdir(INSIGHTS_DIR);
  const articleEntries = [];

  for (const file of files.filter((f) => f.endsWith('.md'))) {
    const raw = await fs.readFile(path.join(INSIGHTS_DIR, file), 'utf8');
    const fm = extractFrontmatterFields(raw);
    if (fm.published === 'false') continue;
    const slug = fm.slug || file.replace(/\.md$/, '');
    articleEntries.push({
      path: `/insights/${slug}`,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: fm.updatedAt || fm.publishedAt || '2026-12-31',
    });
  }

  const allUrls = [
    ...STATIC_ROUTES,
    ...articleEntries.sort((a, b) => a.path.localeCompare(b.path)),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (entry) => `  <url>
    <loc>${SITE_URL}${entry.path}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  await fs.writeFile(SITEMAP_OUT, xml, 'utf8');
  console.log(`Generated sitemap.xml with ${allUrls.length} indexable URLs (${articleEntries.length} Insights articles).`);
}

generateSitemap().catch((err) => {
  console.error(err);
  process.exit(1);
});
