# Snatcho Labs Insights — Content Governance & SEO/AEO/GEO Measurement Plan

## 1. Publishing Architecture (Markdown + Auto-Sitemap)
- All Insights articles live as standalone Markdown files inside `src/content/insights/*.md`.
- Adding a future article requires creating one `.md` file with required YAML frontmatter (`title`, `slug`, `excerpt`, `category`, `publishedAt`, `updatedAt`, `featuredImage`, `imageAlt`, `seoTitle`, `metaDescription`, `ctaLabel`, `ctaTo`, `published: true`) and running `npm run build`.
- `scripts/generate-sitemap.mjs` automatically compiles `public/sitemap.xml` before Vite builds `dist/`, ensuring every published `/insights/:slug` article is immediately listed for search crawlers.

---

## 2. Prioritized 10-Topic Editorial Program

### Phase 1 — Three Published Cornerstone Guides
1. **How Much Does It Cost to Build a Business Website in India?** (`/insights/how-much-does-a-business-website-cost-india`)
   - *Category:* Web Development & Software · *Intent:* Commercial price research -> `/pricing`
2. **Website vs Web Application: What Does Your Business Actually Need?** (`/insights/website-vs-web-application-what-does-your-business-need`)
   - *Category:* Business Technology · *Intent:* Solution scoping -> `/services` & `/contact`
3. **7 Business Processes You Can Automate Without Hiring More Staff** (`/insights/7-business-processes-to-automate-without-hiring`)
   - *Category:* AI & Business Automation · *Intent:* Workflow bottleneck relief -> `/services#ai-automation`

### Phase 2 — Prioritized Backlog (7 Remaining Topics in `src/content/insights/backlog.js`)
4. *What Is an ERP System, and When Does a Business Need One?* (Enterprise Systems)
5. *Why Your Business Might Have Outgrown Spreadsheets* (Business Technology)
6. *How to Turn a Business Idea into a Working MVP* (Startup & Product Engineering)
7. *AI Automation for Small Businesses: Practical Use Cases* (AI & Business Automation)
8. *Custom Software vs Ready-Made Software: Which Is Better?* (Technology Explained)
9. *How Much Does It Cost to Build an App in India?* (Web Development & Software)
10. *What Should You Look for Before Hiring a Software Development Company?* (Startup & Product Engineering)

---

## 3. Ongoing Measurement & Prioritization Cadence (No Unverified Projections)

After CloudFront SPA routing repair and `sitemap.xml` submission in Search Console / Bing Webmaster Tools, review metrics monthly in a lightweight log tracking:

| Metric | Source | How It Guides Next Articles |
| --- | --- | --- |
| **Indexed Status** | Google Search Console URL Inspection | Verify `HTTP 200`, canonical match, and rendered DOM per `/insights/:slug` |
| **Impressions & Search Queries** | Search Console Performance | Identify which buyer questions trigger early impressions with weak click depth |
| **Clicks & CTR (%)** | Search Console Performance | Refine `seoTitle` and `metaDescription` when impressions are healthy but CTR lags |
| **Average Position** | Search Console Performance | Prioritize internal links and deeper examples on guides sitting near page 1 thresholds |
| **Enquiry Attribution** | `/contact` submissions & discovery calls | Note which articles buyers read prior to booking consultations |
| **AI Search Citations** | Periodic checks on Google AI Overviews & `OAI-SearchBot`-indexed search engines | Verify whether structured definitions/tables are cited cleanly without `snatchlabs.co` conflation |
