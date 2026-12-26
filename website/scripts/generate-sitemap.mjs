import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const INSIGHTS_DIR = path.join(ROOT, 'src', 'content', 'insights');
const SITEMAP_OUT = path.join(ROOT, 'public', 'sitemap.xml');
const SITE_URL = 'https://labs.snatchoindia.com';

const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/pricing', priority: '0.9', changefreq: 'monthly' },
  { path: '/insights', priority: '0.8', changefreq: 'weekly' },
  { path: '/approach', priority: '0.8', changefreq: 'monthly' },
  { path: '/work', priority: '0.7', changefreq: 'monthly' },
  { path: '/products/analytics', priority: '0.8', changefreq: 'monthly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
  { path: '/terms', priority: '0.4', changefreq: 'yearly' },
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
      lastmod: fm.updatedAt || fm.publishedAt || '2026-11-30',
    });
  }

  const today = '2026-11-30';
  const allUrls = [
    ...STATIC_ROUTES.map((r) => ({ ...r, lastmod: today })),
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
  console.log(`Generated sitemap.xml with ${allUrls.length} URLs (${articleEntries.length} Insights articles).`);
}

generateSitemap().catch((err) => {
  console.error(err);
  process.exit(1);
});
