# Snatcho Labs — MIS Tool GCP Deployment Handover (for Prem)

**Date:** `2026-12-26`  
**Backend Path:** `/mis-tool/backend/` (Docker build context: `/mis-tool/backend`)  
**Source Verification:** Audited directly from `Dockerfile`, `requirements.txt`, `app/main.py`, `app/security.py`, `app/profiler.py`, `app/analyzer.py`, `app/excel_builder.py`, and `app/pdf_builder.py`.

---

## Architecture Overview

```mermaid
flowchart LR
    U["Visitor Browser"] --> CF["Cloudflare Pages\n(labs.snatchoindia.com)\nRoot: /website -> dist/"]
    CF --> CW["Cloudflare Worker\n(POST /api/contact)\nResend Email API"]
    U --> API["Google Cloud Run (asia-south1)\nRoot: /mis-tool/backend\n--max-instances=1"]
    API --> TMP["Container Ephemeral Disk\n/tmp/mis-sessions/{sessionId}/\n30-min TTL"]
    API --> MEM["In-Process Memory\n_rate_buckets (20 req/min/IP)"]
```

- **No PostgreSQL, Supabase, Redis, Celery, or external AI APIs are used.**
- **No Google OAuth or Resend credentials are needed by the MIS Tool backend.**

---

## Answers to All 12 DevOps Questions

| # | Question | Verified Answer | Source |
| --- | --- | --- | --- |
| 1 | **Is it Dockerized? Path & build context?** | **Yes.** `mis-tool/backend/Dockerfile`, build context `mis-tool/backend`. Uses `python:3.12-slim`, non-root user `misuser` (`uid 10001`), installs `requirements.txt` (`--no-cache-dir`), copies `app/`, creates `/tmp/mis-sessions`. | `mis-tool/backend/Dockerfile` |
| 2 | **Exact Python version & dependencies?** | **Python 3.12** (tested locally on `3.12.10`). Pinned deps: `fastapi==0.115.6`, `uvicorn[standard]==0.34.0`, `python-multipart==0.0.20`, `pandas==2.2.3`, `numpy==2.2.1`, `openpyxl==3.1.5`, `xlsxwriter==3.2.0`, `defusedxml==0.7.1`, `reportlab==4.2.5`, `httpx==0.28.1`, `pytest==8.3.4`. *(Note: `httpx` and `pytest` are test-only.)* | `mis-tool/backend/requirements.txt` |
| 3 | **Startup command, bind address & port?** | `CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8080} --no-access-log"]`. Binds `0.0.0.0` and **respects Cloud Run `$PORT`**, defaulting to `8080`. | `mis-tool/backend/Dockerfile` (L16–17) |
| 4 | **Background processing, scheduled jobs, long-running ops?** | **None.** Synchronous REST HTTP processing only. No Celery, cron, queues, or background worker processes. Expired-session cleanup (`cleanup_expired_sessions`) runs opportunistically inside HTTP middleware on incoming requests. | `mis-tool/backend/app/main.py` (L55–79) |
| 5 | **External APIs, API keys & env vars?** | **Zero external APIs or API keys.** Only optional env vars: `MIS_TEMP_DIR` (default `/tmp/mis-sessions`), `MIS_ALLOWED_ORIGINS`, `MIS_RATE_LIMIT_PER_MIN` (default `20`), plus Cloud Run `PORT`. | `mis-tool/backend/app/main.py` (L30–39) |
| 6 | **WebSockets, SSE, or persistent connections?** | **None.** Standard HTTP (`GET`, `POST`, `DELETE`, `OPTIONS`) only. | `mis-tool/backend/app/main.py` |
| 7 | **Realistic initial CPU/RAM estimates & assumptions?** | **Estimates (unverified under load):** `1 vCPU`, `1 GiB RAM` (covers Python + pandas + openpyxl on up to 15 MB `.xlsx` / 50k rows + `/tmp` ephemeral files), timeout `120s`, concurrency `10–20`, **`--max-instances=1`**. *(Measured local test suite: 4 tests in `5.76s`.)* | Estimate labelled vs. `security.py` limits |
| 8 | **Health-check endpoint & response?** | `GET /api/health` → `200 OK`: `{"status":"ok","maxUploadBytes":15728640,"retentionMinutes":30}`. Liveness check only. | `mis-tool/backend/app/main.py` (L90–96) |
| 9 | **OS dependencies & container config?** | **None.** No LibreOffice, no poppler, no system fonts required (ReportLab uses built-in Helvetica). Runs as non-root `misuser`. | `Dockerfile`, `requirements.txt` |
| 10 | **Uploaded file handling, report generation & storage?** | Saved on local ephemeral disk under `MIS_TEMP_DIR` (`/tmp/mis-sessions/{32-hex-sessionId}/`): `input.xlsx`/`input.csv`, `meta.json`, `mis-report.xlsx`, `mis-summary.pdf`. **30-min TTL** (`SESSION_TTL_SECONDS = 1800`) based on directory `mtime`, or immediate deletion via `DELETE /api/session/{sessionId}`. | `app/main.py`, `app/security.py` |
| 11 | **Continuous execution required? What happens on stop?** | Only **one process**: `uvicorn app.main:app`. When stopped/restarted/scaled down, all in-flight `/tmp` sessions and in-memory rate-limit counters are wiped cleanly. Visitors mid-flow receive `404` and must re-upload. | `app/main.py`, `Dockerfile` |
| 12 | **Is 24/7 availability required?** | **No.** `min-instances=0` (scale to zero) is workable for low-cost launch, though cold starts and mid-session scale-down resets are possible. Setting `min-instances=1` keeps active sessions warm at higher monthly cost. | `app/main.py` (L30, L144, L201) |

---

## Statelessness, Session Continuity & Multi-Instance Audit

- **Is the API stateless?** **No.** It stores uploaded workbooks, `meta.json`, generated `.xlsx`/`.pdf` files, and expiry timestamps on **local ephemeral disk (`/tmp/mis-sessions`)**, and rate-limit counters (`_rate_buckets`) in **Python process memory**.
- **Same-instance requirement:** **Yes.** `/api/inspect`, `/api/generate`, `/api/download/{id}/...`, and `DELETE /api/session/{id}` **must** hit the same backend instance.
- **Are multiple Cloud Run instances safe today?** **No** — pin **`--max-instances=1`**.
- **Scale-to-zero & cold starts:** Works with `min-instances=0`, with the trade-off of occasional cold starts (a few seconds for Python/pandas import) and clearing any active `/tmp` session if idle scale-down happens between upload and download.
- **How TTL cleanup operates:** Opportunistically inside HTTP middleware (`cleanup_expired_sessions`) whenever any request hits the server. Idle containers do not run a background sweeper, though Cloud Run wipes ephemeral `/tmp` on termination.
- **Database / Redis / Celery required?** **No** for the current single-instance v1 launch. Introduce **Google Cloud Storage (lifecycle expiry)** + **Cloudflare WAF / Cloud Armor rate limiting** only when scaling past 1 instance.

---

## Google Cloud Run vs. Small VPS

| Option | Fit for v1 Launch | Notes |
| --- | --- | --- |
| **Google Cloud Run (`asia-south1`, `max-instances=1`)** — **Recommended** | Best balance | Automatic HTTPS, managed container runtime, zero OS patching, near-zero idle cost (`min-instances=0`, est. ~$0–$5/mo low traffic; higher if `min-instances=1`). |
| **Small VPS (`e2-micro` / `e2-small`)** | Good alternative | Persistent disk & predictable flat cost; requires managing OS updates, TLS reverse proxy, restarts, and firewall rules. |

*Note: Cost ranges are rough estimates — confirm with the GCP Pricing Calculator before provisioning.*

---

## Environment Variables Table

| Variable | Required | Component | Secret? | Example |
| --- | --- | --- | --- | --- |
| `MIS_ALLOWED_ORIGINS` | **Yes (prod)** | Cloud Run | No | `https://labs.snatchoindia.com` |
| `MIS_TEMP_DIR` | Optional | Cloud Run | No | `/tmp/mis-sessions` (already set in Dockerfile) |
| `MIS_RATE_LIMIT_PER_MIN` | Optional | Cloud Run | No | `20` |
| `PORT` | Injected by Cloud Run | Cloud Run | No | `8080` |
| `VITE_MIS_API_BASE_URL` | **Yes (prod)** | Cloudflare Pages build | No | `https://mis-api.snatchoindia.com` |
| `RESEND_API_KEY` | **Yes (contact form)** | Cloudflare Worker | **Yes** | Set via `wrangler secret put RESEND_API_KEY` |

---

## Copy-Paste Summary for Prem

> Hi Prem — the repo is now cleanly organized into `/website`, `/mis-tool/backend`, and `/docs`.
> - **MIS Tool Backend:** `/mis-tool/backend` (`Dockerfile` ready, Python 3.12, binds `0.0.0.0:${PORT:-8080}`, `--no-access-log`, non-root `misuser`). Zero DB, zero Redis, zero Celery, zero external API keys.
> - **Important:** Uses ephemeral `/tmp/mis-sessions` (30-min TTL, opportunistic request-triggered cleanup) and in-memory rate limits — **please deploy on Cloud Run (`asia-south1`) with `--max-instances=1 --cpu=1 --memory=1Gi --timeout=120`**.
> - **Health check:** `GET /api/health` → `200 {"status":"ok",...}`.
> - **Env vars:** `MIS_ALLOWED_ORIGINS=https://labs.snatchoindia.com` (backend), `VITE_MIS_API_BASE_URL=<cloud-run-url>` (Cloudflare Pages). `RESEND_API_KEY` is only for the separate Cloudflare Worker in `/website/workers/`.
