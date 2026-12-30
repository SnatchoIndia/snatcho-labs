# Organic Growth Sprint 01 — Complete Implementation & Strategy Report

**Date:** `2026-12-31`  
**Canonical Domain:** `https://labs.snatchoindia.com/` *(no `www`)*  
**Official Host:** Cloudflare Pages  
**GTM Container:** `GTM-KRZHBK2G` *(`GTM-MGHRR8KZ` absent)*  
**Microsoft Clarity:** `zz0bmetsiz` *(single loader; MIS Tool & Contact form masked)*  
**Repository:** `SnatchoIndia/snatcho-labs`

---

## 1. GTM Implementation & Tracking Event Specification

- **Container:** `GTM-KRZHBK2G` installed once in `website/index.html` (`<script>` in `<head>` + `<noscript>` iframe immediately after `<body>`).
- **SPA Route Tracking:** `RouteTracker` in `website/src/App.jsx` pushes `page_view` (and `mis_tool_view` on `/products/analytics`) via `website/src/lib/analytics.js` to `window.dataLayer`.
- **GA4 Status:** **PENDING owner Measurement ID.** Do NOT invent a `G-...` ID. Inside GTM (`GTM-KRZHBK2G`):
  1. Go to **Google Analytics → Admin → Data Streams → Web → Copy Measurement ID (`G-XXXXXXXXXX`)**.
  2. In **GTM (`GTM-KRZHBK2G`) → Tags → New → Google Tag**, paste your real `G-...` ID, trigger on **All Pages**.
  3. Set up GA4 **Event** tags listening to Custom Event triggers below, then **Preview → Publish**.

| Event Name | Trigger / Location | Allowed Non-PII Parameters | Forbidden Parameters |
| --- | --- | --- | --- |
| `page_view` | Every SPA route change (`RouteTracker`) | `page_path`, `page_title` | query strings with PII |
| `mis_tool_view` | Visiting `/products/analytics` | `page_path` | — |
| `mis_tool_interaction` | Upload/inspect/generate/download | `mis_action`, `file_type`, `sheet_count`, `dataset_family` | **filenames, cell contents, financial values, emails** |
| `form_start` | Contact form first interaction | `form_name` | name, email, message |
| `generate_lead` | Contact form accepted | `service_track` | name, email, company, message |
| `cta_click` | Key button clicks | `cta_label`, `cta_location` | — |

---

## 2. Google Search Console Verification Checklist (URL-Prefix: `https://labs.snatchoindia.com/`)

1. Deploy `sprint/organic-growth-01` (after merging into `main`).
2. Confirm **`https://labs.snatchoindia.com/googlea3f62718c15ed539.html`** returns exact 53-byte body `google-site-verification: googlea3f62718c15ed539.html` (NOT `index.html`).
3. Confirm **`https://labs.snatchoindia.com/`** serves `GTM-KRZHBK2G` in `<head>` (supports **either** HTML file verification OR GTM verification).
4. In **Google Search Console → Add property → URL prefix**, enter **`https://labs.snatchoindia.com/`** (without `www`).
5. Click **Verify** (HTML file or Google Tag Manager).
6. Submit **`https://labs.snatchoindia.com/sitemap.xml`** (`13` clean indexable public URLs; draft legal pages excluded).
7. Import property into **Bing Webmaster Tools** to unlock Bing AI Performance reporting.

---

## 3. Technical SEO Implementation Summary

- **Fixed `CRITICAL` live `canonical elsewhere` bug:** Added `website/scripts/prerender.mjs` (runs automatically during `npm run build`) emitting per-route `dist/<route>/index.html` with **self-referencing `<link rel="canonical">`**, unique `<title>`, `<meta name="description">`, `og:type` (`article` on guides), Open Graph tags, and route-specific JSON-LD — **without migrating frameworks**.
- **Fixed `HIGH` soft-404 bug:** Added `dist/404.html` (`noindex, follow`) so Cloudflare Pages serves genuine `HTTP 404` on unknown paths.
- **Cleaned `sitemap.xml`:** Excluded draft `/privacy` and `/terms` (now marked `noindex, follow` until legal review completes); updated `lastmod` to `2026-12-31`.
- **Verified live security headers:** `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.

---

## 4. MIS Tool SEO Strategy (`/products/analytics`)

- **Target clusters (India & SME commercial intent — zero invented search volumes):**
  - `mis report format in excel` / `how to make mis report in excel`
  - `free mis report generator` / `excel to mis dashboard`
  - `management information system reporting tool india`
  - `monthly sales and profit mis report template`
  - `crm lead pipeline mis report excel`
- **Implemented on `/products/analytics`:** Unique title & meta description, clear `<h1>`, real feature breakdown, 4 buyer-focused **FAQs**, `SoftwareApplication` JSON-LD, internal links from homepage spotlight, header/footer nav, and the new `MIS, Excel & BI` guide.

---

## 5. Official Policy & Source Register (Verified `2026-12-31`)

| Source | URL | Status / Note |
| --- | --- | --- |
| Google Search Status Dashboard | `https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history` | Dec 2026 Core Update (`2–18 Dec 2026`) & Spam Update (`8–9 Dec 2026`) completed. |
| Google Search Essentials & Spam Policies | `https://developers.google.com/search/docs/essentials` | Official policy baseline — no fake reviews, scaled thin content, or doorway pages. |
| Google AI Features & Crawlers | `https://developers.google.com/search/docs/appearance/ai-features` | Prerendered HTML helps Googlebot & AI search retrieval; `llms.txt` & FAQ schema do **not** guarantee citations/rich results. |
| OpenAI Search Crawlers | `https://platform.openai.com/docs/bots` | `OAI-SearchBot` allowed in `robots.txt` for search; `GPTBot` blocked for bulk training. |
| Bing Webmaster Guidelines | `https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a` | `bingbot` allowed; import GSC into Bing WT after verification. |
