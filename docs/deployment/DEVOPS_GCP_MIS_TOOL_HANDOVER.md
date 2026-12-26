# Snatcho Labs — DevOps Handover: MIS Tool Backend (GCP) & Website Release

**Date:** `2026-12-26`  
**Audience:** Prem (DevOps) & Neville (Owner)  
**Mode:** Evidence-based audit & handover specification — **NO commits, pushes, deploys, DNS changes, or cloud resources created.**

---

## 1. Architecture Diagram

```mermaid
flowchart LR
    U["Visitor Browser"] --> CF["Cloudflare Pages\n(labs.snatchoindia.com)\nStatic React/Vite dist/"]
    CF --> CW["Cloudflare Worker\n(POST /api/contact)\nResend Email API"]
    U --> API["Google Cloud Run (1 instance)\nFastAPI MIS Tool API\n(/api/health, /inspect, /generate, /download, DELETE)"]
    API --> TMP["Container Ephemeral Disk\n/tmp/mis-sessions/{sessionId}/\n(input, meta.json, .xlsx, .pdf)\n30-min TTL"]
    API --> MEM["In-Process Memory\n_rate_buckets (20 req/min/IP)"]
```

- **No database (PostgreSQL / Supabase / Redis) is used by the MIS Tool backend.**
- **No external APIs, AI API keys, Google OAuth, or Resend keys are used by the MIS Tool backend.**
- **Do NOT send uploaded workbooks or financial data through Resend.**

---

## 2. Answers to All 12 DevOps Questions (Code-Evidenced)

| # | Question | Verified Answer | Code Evidence |
| --- | --- | --- | --- |
| 1 | **Is the backend Dockerized? What does the Dockerfile do?** | **Yes.** Uses `python:3.12-slim`, sets `PYTHONDONTWRITEBYTECODE=1`, `PYTHONUNBUFFERED=1`, `MIS_TEMP_DIR=/tmp/mis-sessions`, installs `requirements.txt` (`--no-cache-dir`), copies `app/`, creates non-root user `misuser` (`uid 10001`), creates `/tmp/mis-sessions`, runs `uvicorn` on port `8080` with `--no-access-log`. | `_product-workspace/mis-generator/Dockerfile` (L1–17) |
| 2 | **Python version & dependencies?** | **Python 3.12** (`python:3.12-slim`, tested locally on `3.12.10`). Exact pinned versions in `requirements.txt`: `fastapi==0.115.6`, `uvicorn[standard]==0.34.0`, `python-multipart==0.0.20`, `pandas==2.2.3`, `numpy==2.2.1`, `openpyxl==3.1.5`, `xlsxwriter==3.2.0`, `defusedxml==0.7.1`, `reportlab==4.2.5`, `httpx==0.28.1`, `pytest==8.3.4`. *(Note: `httpx` and `pytest` are only used by tests and could be split into `requirements-dev.txt` later.)* | `requirements.txt` (L1–11), `Dockerfile` (L1) |
| 3 | **Production startup command, port, and Cloud Run `$PORT`?** | `CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8080", "--no-access-log"]`. **Does NOT read `$PORT` yet** — port `8080` is hardcoded. Works on Cloud Run's *default* port (`8080`), **must** be updated to `${PORT:-8080}` (via `sh -c`) if a custom port is configured. | `Dockerfile` (L16–17) |
| 4 | **Background processing, scheduled tasks, async jobs, long-running ops?** | **No.** All requests run synchronously inside the HTTP request/response cycle (no Celery, cron, queues, or worker processes). Cleanup (`cleanup_expired_sessions`) runs opportunistically inside HTTP middleware on incoming requests. | `app/main.py` (L55–79, L100–179) |
| 5 | **External APIs, API keys, or env vars?** | **Zero external APIs or API keys.** Only 3 optional env vars exist: `MIS_TEMP_DIR`, `MIS_ALLOWED_ORIGINS`, `MIS_RATE_LIMIT_PER_MIN`. | `app/main.py` (L30–39) |
| 6 | **WebSockets, SSE, or persistent connections?** | **No.** Standard REST HTTP (`GET`, `POST`, `DELETE`, `OPTIONS`) only. | `app/main.py` (L46, L90–214) |
| 7 | **Initial CPU, memory, concurrency & timeout assumptions?** | **Estimates (not load-tested yet):** `1 vCPU`, `1 GiB RAM` (pandas + openpyxl on up to 15 MB `.xlsx` / 50k rows), request timeout `60s`–`120s`, concurrency `10`–`20`, **`min-instances=0`** (or `1` if avoiding cold starts & mid-session wipe) and **`max-instances=1` (REQUIRED until storage moves to GCS)**. *(Measured local unit test time: 4 tests in `5.76s`.)* | `app/security.py` (L14–19), estimate clearly labelled |
| 8 | **Health-check endpoint? What does it check?** | **Yes:** `GET /api/health` returns `200 OK` JSON: `{"status": "ok", "maxUploadBytes": 15728640, "retentionMinutes": 30}`. It is a **liveness check only** — does not test disk writeability or downstream services (there are no downstream services). | `app/main.py` (L90–96) |
| 9 | **OS-level dependencies or special config?** | **None required.** All Python deps ship binary wheels or pure Python on `python:3.12-slim` (ReportLab uses built-in Helvetica; no LibreOffice/system fonts required). | `Dockerfile` (L1–17), `requirements.txt` (L1–11) |
| 10 | **Where are uploaded files / reports stored & for how long?** | Local disk at `MIS_TEMP_DIR` (`/tmp/mis-sessions/{32-hex-sessionId}/`): `input.xlsx`/`input.csv`, `meta.json`, `mis-report.xlsx`, `mis-summary.pdf`. **Retention:** `30 minutes` (`SESSION_TTL_SECONDS = 1800`) based on directory `mtime` (touched on `/api/generate`), or immediate deletion via `DELETE /api/session/{sessionId}`. | `app/main.py` (L30, L109–111, L123, L161–167, L206–214), `app/security.py` (L20, L107–123) |
| 11 | **Continuous execution required? Which processes?** | Only **one process**: `uvicorn app.main:app`. No separate worker, scheduler, or DB daemon. | `Dockerfile` (L17) |
| 12 | **24/7 availability or scale to zero?** | Can run with **scale-to-zero (`min-instances=0`)** for lowest cost, **with one trade-off:** if Cloud Run scales the container down between `/api/inspect` and `/api/download`, `/tmp/mis-sessions` is wiped and the visitor receives `404` and must re-upload. Setting **`min-instances=1`** avoids that cold-start/session-loss window at higher monthly cost. | `app/main.py` (L30, L144, L201) |

---

## 3. Statelessness & Cloud Run Compatibility Audit

### **Verdict: NOT truly stateless. Single-instance Cloud Run (`max-instances=1`) ONLY for launch.**

| State Item | Storage Mechanism | Location in Code |
| --- | --- | --- |
| Session ID (`32-hex` UUID) | Directory name under `TMP_ROOT` | `app/main.py:108–109`, `app/security.py:126–132` |
| Uploaded file (`input.xlsx`/`csv`) | Local container disk (`/tmp/mis-sessions/{id}/`) | `app/main.py:110–111` |
| Generated `.xlsx` & `.pdf` | Local container disk (`/tmp/mis-sessions/{id}/`) | `app/main.py:161–165` |
| Session metadata (`filename`, `ext`, `createdAt`) | `meta.json` on local container disk | `app/main.py:123–124` |
| Expiry timestamp | Filesystem `mtime` of session directory (`os.utime` on generate) | `app/main.py:167`, `app/security.py:117` |
| Rate-limit counters | **In-process Python dict** (`_rate_buckets`) | `app/main.py:52, 61–74` |
| Cleanup execution | **Request-triggered** in HTTP middleware (not cron, not startup) | `app/main.py:55–59` |

**Answers to all 10 Cloud Run questions:**
1. **Truly stateless?** **No.** Depends on local disk (`/tmp/mis-sessions`) and process memory (`_rate_buckets`).
2. **Storage used?** Local `/tmp` disk + Python dict `_rate_buckets`.
3. **Cross-instance routing (`inspect → generate → download → delete`)?** **Breaks** if routed to different instances → `404`.
4. **Container restart / scale-to-zero / replacement?** All active sessions and rate-limit counters are wiped cleanly. Visitors mid-flow get `404` (*"This session expired or was deleted. Please upload the file again."*).
5. **Two simultaneous uploads?** **Safe** on 1 instance — each upload gets a unique `uuid.uuid4().hex` directory. *(Heavy concurrent 15 MB uploads could spike RAM; watch memory under load.)*
6. **Can one visitor access another's report?** Path traversal is blocked by strict `^[0-9a-f]{32}$` regex + `.resolve()` parent check (`app/security.py:126–132`). Directory listing is not exposed. Only someone holding the random 128-bit hex `sessionId` can download or delete it.
7. **Cleanup schedule?** **Request-triggered** (opportunistic on every HTTP request).
8. **Are expired files guaranteed to be removed?** **Only** when another HTTP request arrives OR when the container shuts down (Cloud Run wipes ephemeral `/tmp`). *No periodic background sweeper runs during idle periods.*
9. **Multiple Cloud Run instances supported safely?** **No** — must pin **`--max-instances=1`** for the initial release.
10. **Changes required for reliable Cloud Run:**
    - **Before multi-instance / HA:** Move session files + `meta.json` to **Google Cloud Storage (GCS)** with a 1-day/auto-expiry lifecycle rule and move rate limiting to Cloudflare WAF / Cloud Armor (or Redis).
    - **Before launch even on single-instance (`max-instances=1`):** Update `Dockerfile` line 17 to respect `$PORT` (`sh -c "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8080} --no-access-log"`). *(Note: Cloud Run also caps container `/tmp` against allocated **memory** — so `1 GiB` RAM covers both runtime + active temp files safely at low traffic.)*

---

## 4. GCP Deployment Recommendation

| Option | Fit | Pros | Cons |
| --- | --- | --- | --- |
| **Cloud Run (`max-instances=1`, `1 vCPU`, `1 GiB`)** — **RECOMMENDED** | Best v1 launch choice | Zero VM patching, automatic HTTPS, built-in Cloud Logging, near-zero idle cost (`min-instances=0`), effortless upgrade path to GCS later | Must pin `max-instances=1`; scale-to-zero wipes in-flight `/tmp` sessions |
| **Compute Engine VM (`e2-small` / `e2-micro`)** | Alternative | Persistent disk across requests, predictable flat monthly cost, simple single process | You own OS patching, TLS proxy (Caddy/Nginx), restarts, firewall rules |
| **GKE / App Engine / PostgreSQL / Redis / Celery** | **Do NOT use** | Unnecessary | Adds cost & complexity not justified by current code |

- **Cost assumptions (rough public GCP estimates — verify in GCP Pricing Calculator before launch):**
  - Cloud Run (`1 vCPU / 1 GiB`, `min-instances=0`, low early traffic): **~$0–$5/mo** (often within free tier).
  - Cloud Run (`min-instances=1` always warm): noticeably higher (~**$15–$30+/mo** depending on region & idle billing settings).
  - Recommended region for India users: **`asia-south1` (Mumbai)**.
  - Custom API domain: e.g. `https://mis-api.snatchoindia.com` → set `VITE_MIS_API_BASE_URL` on Cloudflare Pages.

---

## 5. Environment Variables & Secrets Table

| Variable Name | Required? | Component | Secret? | Example Non-Secret Format | How to Configure |
| --- | --- | --- | --- | --- | --- |
| `MIS_TEMP_DIR` | Optional (default in Dockerfile) | MIS Backend | No | `/tmp/mis-sessions` | Already set in `Dockerfile` |
| `MIS_ALLOWED_ORIGINS` | **Required in prod** | MIS Backend | No | `https://labs.snatchoindia.com` | Cloud Run env var (comma-separated) |
| `MIS_RATE_LIMIT_PER_MIN` | Optional (default `20`) | MIS Backend | No | `20` | Cloud Run env var |
| `PORT` | Injected by Cloud Run | MIS Backend | No | `8080` | Requires updating `Dockerfile` CMD to `${PORT:-8080}` |
| `VITE_MIS_API_BASE_URL` | **Required in prod** | Website (build time) | No | `https://mis-api.snatchoindia.com` | Cloudflare Pages env var (public URL) |
| `RESEND_API_KEY` | **Required for contact form** | Cloudflare Worker (`workers/contact-worker.js`) | **YES** | *(never commit)* | `npx wrangler secret put RESEND_API_KEY` (rotated key only) |

**Confirmed:** MIS backend requires **NO** Google OAuth, **NO** database URL, **NO** Resend key, and **NO** external AI API key.

---

## 6. Repository & Git Release Strategy

- **Local website repo (`prod website/`):**
  - Branch: `redesign/commercial-clarity` (HEAD `134c7fd`, uncommitted updates including **`MIS Tool`** label, `/products/analytics`, `MisGeneratorWidget`, `public/_headers`, 4th Insights guide, and `docs/DEVOPS_GCP_MIS_TOOL_HANDOVER.md`).
  - **`git remote -v` is empty** because this is a local working tree with no `origin` configured yet (not yet linked to `https://github.com/SnatchoIndia/snatcho-labs`).
  - Target GitHub repo `SnatchoIndia/snatcho-labs` currently sits on old `main` (last pushed `2026-03-31`).
  - **Approved label check:** All `src/` files use **`MIS Tool`** (`0` occurrences of `"MIS Generator"` in `src/`). Only `public/llms.txt:28` uses the descriptive phrase `(Free Excel & CSV MIS Generator)`.
- **Backend isolation:**
  - `_product-workspace/` is cleanly ignored via `.git/info/exclude` (NOT `.gitignore`).
  - `_product-workspace/mis-generator/` has **NO `.git` folder** of its own.
  - **Recommendation:** Publish `mis-generator/` as a **separate private GitHub repository** (e.g., `SnatchoIndia/snatcho-mis-api`) so DevOps can build/deploy Cloud Run independently of the static website.
- **Files that must NEVER be committed:** `.env`, `.env.*`, `.venv/`, `var/`, `__pycache__/`, `.pytest_cache/`, uploaded user files, generated `.xlsx`/`.pdf` outputs, `node_modules/`, `dist/`, `.vite/`.
- **Safe website release strategy (preserves `SnatchoIndia/snatcho-labs` history):**
  1. Review `git status` & `git diff` in `prod website/` and commit approved changes locally on a release branch.
  2. Clone `SnatchoIndia/snatcho-labs` separately (or add remote without force-pushing), create a **preview branch** (e.g., `release/mis-tool-launch`), push **there** (never force-push `main`).
  3. Verify the Cloudflare Pages preview URL, then open a PR into `main` for owner-approved merge.

---

## 7. Exact Docker Build & Local Verification Commands

```bash
# Build (from _product-workspace/mis-generator/)
docker build -t snatcho-mis-api:v1 .

# Run locally simulating Cloud Run
docker run --rm -p 8080:8080 \
  -e MIS_ALLOWED_ORIGINS="https://labs.snatchoindia.com,http://localhost:3000" \
  -e MIS_RATE_LIMIT_PER_MIN="20" \
  snatcho-mis-api:v1

# Health check
curl -i http://127.0.0.1:8080/api/health
```

---

## 8. Security, Privacy, Logging & Monitoring
- **Privacy:** No workbook contents, filenames, or query strings are logged (`--no-access-log` in `Dockerfile`). Configure Cloud Run request logging accordingly and avoid attaching APM body capture.
- **Security controls verified:** `15 MB` upload cap, `.xlsx`/`.csv` allowlist, ZIP entry/ratio/size bomb guards, macro rejection (`vbaProject.bin`), formula-injection escaping (`=`, `+`, `-`, `@`), `32-hex` session ID regex + path-traversal check, `nosniff`, `private, no-store`, `no-referrer`, non-root user (`misuser`).
- **Known gaps for DevOps:**
  - In-process `_rate_buckets` trusts the first IP of `x-forwarded-for` — put Cloudflare WAF / Cloud Armor rate limiting in front for real abuse protection.
  - Cloud Run's `/tmp` counts against container memory.
  - No `pytest` / `httpx` separation in `requirements.txt` yet (harmless, slightly larger image).
  - Real Cloud Run cold-start & 15 MB concurrent load test has **not** been executed yet.

---

## 9. Deployment Checklist & Rollback Plan

**Pre-Deploy Checklist**
1. [ ] Update `Dockerfile` `CMD` to respect `${PORT:-8080}`.
2. [ ] Create separate repo for `mis-generator/` (exclude `.venv/`, `var/`, `.pytest_cache/`, `__pycache__/`).
3. [ ] Deploy to **Cloud Run (`asia-south1`)** with `--max-instances=1 --memory=1Gi --cpu=1 --timeout=120`.
4. [ ] Set `MIS_ALLOWED_ORIGINS=https://labs.snatchoindia.com`.
5. [ ] Verify `GET /api/health` returns `200`.
6. [ ] Smoke test live `.xlsx` + `.csv` upload → inspect → generate → Excel download → PDF download → `DELETE`.
7. [ ] Set `VITE_MIS_API_BASE_URL` in Cloudflare Pages, deploy website preview branch, verify `/sitemap.xml` returns XML (not HTML), canonical is `https://labs.snatchoindia.com/`, and HSTS is present.
8. [ ] Configure rotated `RESEND_API_KEY` on Cloudflare Worker (`POST /api/contact`).

**Rollback Plan**
- **Website (Cloudflare Pages):** Roll back immediately to the prior deployment revision in Cloudflare Dashboard → Deployments.
- **MIS Backend (Cloud Run):** Shift 100% traffic back to the previous revision (or set `max-instances=0` to pause API safely without affecting the static marketing site).

---

## 10. Copy-Paste Message for Prem (DevOps)

> Hi Prem — here is the deployment summary for the **Snatcho Labs MIS Tool** backend (`_product-workspace/mis-generator/`):
> - **Stack:** Python 3.12 (`python:3.12-slim`), FastAPI + Uvicorn + pandas/openpyxl/xlsxwriter/reportlab. **No database, no Redis, no Celery, no external API keys, no OAuth.**
> - **Dockerized:** Yes (`Dockerfile` runs as non-root `misuser`, `--no-access-log`). Please note one small patch needed before prod: `CMD` currently hardcodes `--port 8080` instead of `${PORT:-8080}`.
> - **Important:** The API is **not** truly stateless — uploaded files/reports live in `/tmp/mis-sessions` (30-min TTL, opportunistic request-triggered cleanup) and rate-limit counters live in Python memory. Please deploy on **Cloud Run (`asia-south1`, `1 vCPU`, `1 GiB RAM`, `--timeout=120`, `--max-instances=1`)** for launch. We can move temp files to GCS later if we need multi-instance scaling.
> - **Health check:** `GET /api/health` → `200 {"status":"ok",...}`.
> - **Env vars:** `MIS_ALLOWED_ORIGINS=https://labs.snatchoindia.com` (backend), `VITE_MIS_API_BASE_URL=<api-url>` (Cloudflare Pages). `RESEND_API_KEY` is only for the separate Cloudflare contact Worker.
> - **Full handover:** `docs/DEVOPS_GCP_MIS_TOOL_HANDOVER.md`.
