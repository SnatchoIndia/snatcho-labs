# Snatcho Labs — Analytics Product Audit, Naming Shortlist & Release Readiness

**Date:** `2026-12-26`  
**Status:** Local engineering & website integration completed; **NO pushes, NO deploys, NO DNS/Cloudflare changes.**  
**Approval Gate:** **Neville retains final approval for product naming, pricing, Google OAuth launch, production deployment, and public release.**

---

## 1. Branch & Repository Map

### Main Website Repository (`prod website`)
- **Active branch:** `redesign/commercial-clarity` (`134c7fd` + 11 uncommitted hardening files + Phase D `/products/analytics` integration)
- **Other branch:** `master` (`175bd76`)
- **Git remotes:** None configured in this local folder (`SnatchoIndia/snatcho-labs` on GitHub is still at old `main` from `2026-03-31`)
- **Boundary:** `/_product-workspace/` is cleanly excluded via `.git/info/exclude`

### Analytics Product Repository (`_product-workspace/`)
| Worktree Path | Branch / HEAD | Purpose |
| --- | --- | --- |
| `_product-workspace/Analytial-Tool/` | `feature/frontend` (`ba3da98`) | Original frontend checkout (untouched) |
| `_product-workspace/wt-backend/` | detached `origin/feature/backend` (`8b3b0e2`) | Read-only backend inspection |
| `_product-workspace/wt-analytics/` | detached `origin/feature/analytics` (`ba125a6`) | Read-only Streamlit forecasting inspection |
| `_product-workspace/wt-ai-query/` | detached `origin/feature/ai-query` (`7b9cb8c`) | Read-only Streamlit AI/CRM demo inspection |
| `_product-workspace/wt-release/` | detached `origin/release/v1.0.0` (`9063335`) | Merged v1.0.0 release reference |
| `_product-workspace/wt-product/` | **`feat/snatcho-labs-analytics-v1.1`** (from `9063335`) | Active unified working branch (`Frontend/` + `server/` + `engine/` + `analytics-original/`) |

**Key branch note:** `wt-analytics` contains statistical forecasting (`statsmodels==0.15.0`) and `wt-ai-query` contains a local SQLite CRM demo + OpenAI-compatible query wrapper. Neither is integrated into Django/PostgreSQL production code; we deliberately **did not** claim or ship unverified AI/CRM/forecasting features.

---

## 2. Product Audit Summary (`wt-product/`)

### What Works (Verified)
- **Frontend (`Frontend/`):** React `19.3.1`, Vite `8.3.5`, TypeScript `~7.0.2`, Tailwind CSS `4.3.4`, `oxlint` (`0` warnings/errors), **241 / 241 tests passing**, clean production build (`dist/`).
- **Security hygiene (Frontend):** Zero `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, or `console.*` leaks. Auth/CSRF/continuity tokens stay in memory only; `HttpOnly` session cookie.
- **Backend (`server/`):** Django `5.2.19`, DRF `3.18.3`, PostgreSQL-only (`psycopg`), `defusedxml` bounded OOXML validation, pinned analytics engine (`pandas`, `numpy`, `openpyxl`, `rapidfuzz`), subprocess worker with lease/heartbeat/fenced atomic publication, signed-cursor pagination, CSV export with formula-injection neutralization (`utf-8-sig`, `QUOTE_ALL`).
- **Batch status:** Contrary to older docs (`BATCH_10A_COMPLETION_REPORT.md`), Batch 10B (`history`, `comparisons`, `reconciliation`), Batch 10C (`file_status`, `column_mappings`, `cleaning_log`, `notices`, `quality_issues`), and CSV exports are **already implemented in code**.

### Partially Works / Gaps / Bugs Found
1. **Race condition in `apps/analyses/queue.py:recover_abandoned()`** → **FIXED locally** in `wt-product/server/apps/analyses/queue.py` (now locks row with `select_for_update()` and re-checks `lease_expires_at__lt=now` inside `transaction.atomic()` before deleting `AnalysisResult`).
2. **Production Django settings hardening (`config/settings/prod.py`)** → **FIXED locally** (added `SECURE_PROXY_SSL_HEADER`, `SECURE_HSTS_SECONDS`, `SECURE_HSTS_INCLUDE_SUBDOMAINS`, `SECURE_CONTENT_TYPE_NOSNIFF`, `CSRF_TRUSTED_ORIGINS` from env, fail-fast empty `ALLOWED_HOSTS`).
3. **Missing `/workspace/source-files` rewrite in `Frontend/vercel.json`** → **FIXED locally**.
4. **SVG stroke stretching in `HistoryTrends.tsx`** (`preserveAspectRatio="none"`) → **FIXED locally** (`vectorEffect="non-scaling-stroke"`).
5. **Unused `Manrope`, `JetBrains Mono`, `jspdf`, `jspdf-autotable`** → **WIRED UP locally** (fonts loaded in `main.tsx` + `--font-display`/`--font-mono` tokens; new `src/analytics/exportExecutivePdf.ts` added with `"Export PDF summary"` button in `AnalyticsPage.tsx` using plain `INR ` formatting so PDF glyphs never garble).
6. **Stale API docs:** `PROJECTS_AND_UPLOADS_API_CONTRACT.md` documents `401 SESSION_REQUIRED`, whereas `require_ceo()` actually returns `403`. `BATCH_10A_COMPLETION_REPORT.md` lags behind actual 10B/10C/CSV code.
7. **Unverified / Pending before public release:**
   - Real Google OAuth login & consent screen (local `.env` lacks Client ID/Secret).
   - Official production workbook, manifest & business-rule sign-off (strict vs. partial KPI totals, tolerances, customer/new-client rules).
   - Open CEO auto-provisioning vs. invite/allowlist decision.
   - API/upload rate limiting & automated DB purge for expired `AnalysisRun` / `AnalysisResult` rows.
   - Reverse-proxy/WSGI/APM log redaction for `/api/v1/ceo/auth/google/callback?...`.
   - Shared/object storage if API and worker run on separate hosts (currently local `server/var/`).

---

## 3. Product Naming & Positioning Shortlist (Pending Owner Approval)

*Pricing is explicitly deferred. Do NOT rename the GitHub repo or publish a final name until Neville approves.*

| Candidate Name | Positioning & Vibe | Collision Check Summary (`search_web`) |
| --- | --- | --- |
| **Snatcho Labs Business Analytics** *(current working title)* | Clear, descriptive, zero confusion | Zero conflict; safe interim title |
| **MarginLine** *(by Snatcho Labs)* | Financial clarity, sales/profit/margin focus | Needs domain/trademark check before locking |
| **LedgerPulse** *(avoid)* | Common fintech/analytics overlap | **High collision** (`Pulse Analytics`, `LedgerLens`) — skip |
| **Sutra BI** *(caution)* | India-rooted, strategic BI feel | **Moderate collision** (`sutraanalytics.com`, `qsutra.com`) |
| **Tattva Analytics** *(caution)* | Clean, credible Indian enterprise name | **Moderate collision** (`tattvadatasolutions.io`) |
| **Clearbook** *(avoid)* | Accounting association | **High collision** (`ClearBooks`, `clearbookstech.com`) |

**Recommended interim approach:** Keep using **`Snatcho Labs Business Analytics`** on `/products/analytics` until Neville picks and checks trademark/domain availability for a standalone brand name.

- **One-line description:** Turn structured Excel workbooks into clear sales, profit, vertical, reconciliation, and monthly trend reports—with honest missing-value tracking and exportable PDF/CSV summaries.
- **Target audience:** Founders, SMEs, finance leads, and operations teams moving beyond fragile pivot tables.
- **Tagline:** *Clear numbers. Audit trail included.*

---

## 4. Architecture & Cost Recommendation

**Verdict:** The existing **React/Vite + Django 5.2/DRF + PostgreSQL + separate worker** stack is **well suited** for confidential financial workbook analysis. Do **not** force Django into Cloudflare static hosting or embed the app in an iframe.

| Component | Recommended Setup | Why |
| --- | --- | --- |
| **Company Website (`labs.snatchoindia.com`)** | **Cloudflare Pages** (confirmed official host) | Fast, low/zero static cost, clean `/products/analytics` landing page |
| **Analytics Frontend (`analytics.snatchoindia.com`)** | **Cloudflare Pages** or same-origin proxy path | Keeps marketing & app visually cohesive without iframes |
| **Django API + Worker** | Container host / small VPS (e.g. Railway, Render, Fly.io, or single VM) | Same-host shared volume initially (`server/var/`), or S3/R2 later for horizontal scaling |
| **PostgreSQL** | Managed PostgreSQL (e.g. Neon, Supabase, RDS) | Backups, PITR, strict DB constraints already built |
| **Reverse Proxy / TLS** | Cloudflare + HTTPS proxy with query-string redaction on `/api/v1/ceo/auth/google/callback` | Protects OAuth `code`/`state` outside Django logs |

---

## 5. Website Integration (Phase D — Completed Locally)
- Added dedicated product landing page: [AnalyticsProductPage.jsx](file:///c:/Users/Neville%20Dsouza/Documents/Snatcho%20Database/Snatcho%20Labs/prod%20website/src/pages/AnalyticsProductPage.jsx) (`/products/analytics`) with `SoftwareApplication` JSON-LD (zero fake ratings, reviews, or prices).
- Added secondary homepage product spotlight in [HomePage.jsx](file:///c:/Users/Neville%20Dsouza/Documents/Snatcho%20Database/Snatcho%20Labs/prod%20website/src/pages/HomePage.jsx) (hero & Snatcho Labs services positioning remain dominant).
- Added `Business Analytics (Pre-Release)` link in [SiteFooter.jsx](file:///c:/Users/Neville%20Dsouza/Documents/Snatcho%20Database/Snatcho%20Labs/prod%20website/src/components/layout/SiteFooter.jsx).
- Added `/products/analytics` to [App.jsx](file:///c:/Users/Neville%20Dsouza/Documents/Snatcho%20Database/Snatcho%20Labs/prod%20website/src/App.jsx) and [scripts/generate-sitemap.mjs](file:///c:/Users/Neville%20Dsouza/Documents/Snatcho%20Database/Snatcho%20Labs/prod%20website/scripts/generate-sitemap.mjs).

---

## 6. Local Development Quickstart (`_product-workspace/wt-product/`)
```powershell
# Frontend (Node >= 22.12)
cd "_product-workspace\wt-product\Frontend"
npm.cmd install
npm.cmd run dev        # proxies /api to http://127.0.0.1:8000

# Backend (Python 3.12 + PostgreSQL required — SQLite is rejected)
cd "_product-workspace\wt-product\server"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
# Configure .env with SECRET_KEY, DATABASE_URL, ANALYSIS_PIPELINE, TEMPLATE_STORAGE_DIR
python manage.py migrate
python manage.py runserver localhost:8000

# Separate terminal — Analytics worker
python manage.py run_worker
```

---

## 7. Honest Release-Readiness Verdict

### **VERDICT: Ready for owner review — NOT ready for public production release yet.**

**Blocking items before staging/production:**
1. Owner approval on final **product name**, **commercial/pricing model** (deferred), and **CEO signup policy** (open Google signup vs. allowlist).
2. Configure **real Google OAuth** credentials and **reverse-proxy callback log redaction**.
3. Run the **live PostgreSQL + concurrency + full end-to-end workbook test suite** (PostgreSQL service/env was not active in this sandbox).
4. Add **rate limiting** on anonymous session/upload endpoints and a **scheduled purge** for expired DB run/result rows.
5. Approve the **official production workbook manifest** and **KPI sum rules** (strict null-if-missing vs. partial sums).
6. Visual browser QA across `375px`, `390px`, `768px`, `1024px`, and `1440px` once PostgreSQL & backend are running locally.
