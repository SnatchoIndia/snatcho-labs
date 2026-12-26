# Deployment Guide — Website, MIS Tool Backend & Contact Worker

Each component deploys independently from the single `SnatchoIndia/snatcho-labs` repository.

---

## 1. Website (`/website` → Cloudflare Pages)

- **Root directory:** `website`
- **Build command:** `npm run build` *(runs `node scripts/generate-sitemap.mjs && vite build`)*
- **Build output directory:** `dist`
- **Node version:** `22` (or `20.19+`)
- **Environment variables (Cloudflare Pages → Settings → Environment variables):**
  - `VITE_MIS_API_BASE_URL` = `https://<your-cloud-run-url>` (e.g. `https://mis-api.snatchoindia.com`)
- **SPA fallback & routing:** Handled by Cloudflare Pages (`index.html` fallback for React Router paths; static assets like `/sitemap.xml`, `/robots.txt`, and Google's HTML verification file in `website/public/` are served verbatim).
- **Custom domain:** `https://labs.snatchoindia.com`
- **Security headers:** Included in `website/public/_headers` (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, immutable asset caching).
- **Google Search Console verification file:** Place the exact HTML file supplied by Google inside `website/public/` without renaming or editing it. It will be served at `https://labs.snatchoindia.com/<exact-filename>.html`.
- **Cloudflare `robots.txt` check:** Verify Cloudflare's managed `robots.txt` / Content Signals setting does not strip `Sitemap: https://labs.snatchoindia.com/sitemap.xml`.

---

## 2. MIS Tool Backend (`/mis-tool/backend` → Google Cloud Run)

- **Root directory / Docker build context:** `mis-tool/backend`
- **Dockerfile:** `mis-tool/backend/Dockerfile`
- **Container port:** `${PORT:-8080}` (Cloud Run default `8080`)
- **Startup command:** `sh -c "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8080} --no-access-log"`
- **Recommended initial flags:** `--region=asia-south1 --cpu=1 --memory=1Gi --timeout=120 --max-instances=1 --min-instances=0`
- **Required env var:** `MIS_ALLOWED_ORIGINS=https://labs.snatchoindia.com`
- **Optional env vars:** `MIS_TEMP_DIR=/tmp/mis-sessions`, `MIS_RATE_LIMIT_PER_MIN=20`
- **Health check:** `GET /api/health` → `200 {"status":"ok","maxUploadBytes":15728640,"retentionMinutes":30}`
- **Temporary storage & cleanup:** `/tmp/mis-sessions` (30-min TTL, request-triggered cleanup, immediate deletion via `DELETE /api/session/{sessionId}`).

```bash
# Local Docker build & test
cd mis-tool/backend
docker build -t snatcho-mis-api:v1 .
docker run --rm -p 8080:8080 \
  -e MIS_ALLOWED_ORIGINS="https://labs.snatchoindia.com,http://localhost:3000" \
  snatcho-mis-api:v1
curl -i http://127.0.0.1:8080/api/health
```

---

## 3. Contact Worker (`/website/workers/contact-worker.js` → Cloudflare Worker)

- **Source:** `website/workers/contact-worker.js`
- **Config template:** `website/workers/wrangler.toml.example` (copy to `wrangler.toml`, never commit secrets)
- **Set rotated Resend API key (server-side secret only):**
  ```bash
  cd website/workers
  npx wrangler secret put RESEND_API_KEY
  npx wrangler deploy --config wrangler.toml
  ```
- **Verification:** Submit a test enquiry on `https://labs.snatchoindia.com/contact` and verify:
  1. Internal notification arrives at `labs@snatchoindia.com` with `Reply-To` set to the visitor's email.
  2. Visitor acknowledgement arrives **only** after the internal notification succeeds.
  3. No workbook contents or financial data are ever sent through Resend.
