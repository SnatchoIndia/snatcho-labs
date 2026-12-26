import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

// Pure utility import sanity via manual evaluation without import.meta.glob (Node ESM)
test('cornerstone insight markdown files exist and declare valid frontmatter', async () => {
  const dir = path.resolve('src/content/insights');
  const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.md'));
  assert.ok(files.length >= 4, 'Expected at least 4 published Markdown insights articles');

  const requiredKeys = [
    'title:',
    'slug:',
    'excerpt:',
    'category:',
    'publishedAt:',
    'updatedAt:',
    'featuredImage:',
    'imageAlt:',
    'seoTitle:',
    'metaDescription:',
    'published: true',
  ];

  for (const file of files) {
    const raw = await fs.readFile(path.join(dir, file), 'utf8');
    for (const key of requiredKeys) {
      assert.ok(raw.includes(key), `${file} missing required frontmatter key: ${key}`);
    }
    const imgMatch = raw.match(/featuredImage:\s*"([^"]+)"/);
    assert.ok(imgMatch, `${file} missing featuredImage`);
    const diskImgPath = path.resolve('public', imgMatch[1].replace(/^\//, ''));
    const stat = await fs.stat(diskImgPath);
    assert.ok(stat.size > 1000, `Missing asset file for ${imgMatch[1]}`);
  }
});

test('regression guards: PageMeta image/robots support and dark-card heading & image aspect CSS', async () => {
  const pageMetaSrc = await fs.readFile(path.resolve('src/components/seo/PageMeta.jsx'), 'utf8');
  assert.ok(pageMetaSrc.includes("upsertMeta('property', 'og:image'"), 'PageMeta must sync og:image');
  assert.ok(pageMetaSrc.includes("upsertMeta('name', 'robots', resolvedRobots)"), 'PageMeta must honor robots prop');

  const detailCss = await fs.readFile(path.resolve('src/pages/InsightDetailPage.css'), 'utf8');
  assert.ok(detailCss.includes('.insd-cta-card h2'), 'Insight CTA card must override prose dark heading color');

  const insightsCss = await fs.readFile(path.resolve('src/pages/InsightsPage.css'), 'utf8');
  assert.ok(insightsCss.includes('height: auto;'), 'Insights card images must scale proportionally');
});
