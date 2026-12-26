# Snatcho Labs

> Approachable technology. Serious engineering.

Repository for **Snatcho Labs** (`https://labs.snatchoindia.com`) — the marketing website, **Snatcho Labs Insights** knowledge centre, contact Worker, and the anonymous self-service **MIS Tool**.

## Repository Structure

```text
snatcho-labs/
  website/                 # React/Vite marketing site, Insights, SEO, integrated MIS Tool UI & Cloudflare Worker
  mis-tool/
    frontend/              # Architecture note (interactive UI intentionally stays inside /website/)
    backend/               # Python 3.12 FastAPI MIS Tool engine, tests, Dockerfile & requirements.txt
  docs/
    architecture/          # Product audit, discoverability benchmark, redesign & Insights plans
    deployment/            # GCP Cloud Run handover & separate deployment instructions
    security/              # Production deployment & security hardening guide
  README.md
  .gitignore
```

## Quick Commands

### Website (`/website`)
```powershell
cd website
npm.cmd install
npm.cmd run dev        # local dev server
npm.cmd run lint       # ESLint check
npm.cmd test           # Worker & Insights unit tests
npm.cmd run build      # Generates sitemap.xml + Vite production build (dist/)
```

### MIS Tool Backend (`/mis-tool/backend`)
```powershell
cd mis-tool/backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m pytest -v
uvicorn app.main:app --host 127.0.0.1 --port 8010 --no-access-log
```

## Deployment
See [docs/deployment/WEBSITE_AND_BACKEND_DEPLOYMENT.md](docs/deployment/WEBSITE_AND_BACKEND_DEPLOYMENT.md) and [docs/deployment/MIS_TOOL_GCP_DEPLOYMENT_HANDOVER.md](docs/deployment/MIS_TOOL_GCP_DEPLOYMENT_HANDOVER.md).

## Contact
`labs@snatchoindia.com` · `https://labs.snatchoindia.com`
