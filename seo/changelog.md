# SEO Changelog — Snatcho Labs

| Date | Branch / Scope | Change | Evidence / Owner | Check Date | Revert Rule | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `2026-12-26` | `seo/` baseline | Created baseline SEO workspace & initial audit | `prod website/seo/` | — | N/A | Done |
| `2026-12-31` | `sprint/organic-growth-01` | Added `scripts/prerender.mjs` (self-referencing canonicals + per-route meta + JSON-LD + `404.html`), excluded draft `/privacy` & `/terms` from `sitemap.xml` (`noindex, follow`), added `og:type="article"` support, added SPA `dataLayer` helper (`src/lib/analytics.js`, zero PII), wired MIS Tool FAQs + non-PII events, verified `googlea3f62718c15ed539.html` | `seo/reports/2026-12-31-organic-growth-sprint-01.md` | Day 14 post-deploy (`2027-01-14`) | Revert commit on `sprint/organic-growth-01` | Ready for merge |
