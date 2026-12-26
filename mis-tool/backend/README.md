# Snatcho Labs MIS Generator (Self-Service API & Engine)

Stateless, anonymous, macro-free Excel (`.xlsx`) and optional Executive PDF MIS generator.
No user accounts, no database, no Google OAuth, no API keys required from visitors.

## Local Development

```powershell
cd "_product-workspace\mis-generator"
.\.venv\Scripts\uvicorn.exe app.main:app --host 127.0.0.1 --port 8010 --reload
```

## Run Tests

```powershell
cd "_product-workspace\mis-generator"
.\.venv\Scripts\pytest.exe -v
```

## Environment Variables

- `MIS_ALLOWED_ORIGINS` — comma-separated origins (default includes `localhost:3000`, `localhost:5173`, `https://labs.snatchoindia.com`)
- `MIS_TEMP_DIR` — isolated temporary directory (default `./var/sessions` locally, `/tmp/mis-sessions` in Docker)
- `MIS_RATE_LIMIT_PER_MIN` — per-IP sliding window limit for `/api/inspect` & `/api/generate` (default `20`)

## Privacy & Retention

- Uploaded files and generated `.xlsx`/`.pdf` outputs are stored under random 32-hex session directories with no public static URL.
- Files are automatically deleted after **30 minutes** (`SESSION_TTL_SECONDS = 1800`) or immediately via `DELETE /api/session/{sessionId}`.
- Macro-enabled workbooks (`vbaProject.bin`), path traversal, zip bombs, oversized files (>15 MB), and formula injection (`=`, `+`, `-`, `@`) are blocked/neutralized.
- `--no-access-log` in Docker ensures zero query/filename leakage in container logs.
