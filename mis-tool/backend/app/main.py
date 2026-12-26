"""FastAPI service for the anonymous, self-service Snatcho Labs MIS Generator."""
from __future__ import annotations

import json
import os
import shutil
import time
import uuid
from collections import defaultdict, deque
from pathlib import Path
from typing import Any

from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field

from .analyzer import analyze_sheet
from .excel_builder import build_excel_mis
from .pdf_builder import build_pdf_summary
from .profiler import ROLE_OPTIONS, profile_sheets, read_workbook_sheets
from .security import (
    MAX_UPLOAD_BYTES,
    SESSION_TTL_SECONDS,
    cleanup_expired_sessions,
    ensure_session_dir,
    validate_upload_bytes,
)

TMP_ROOT = Path(os.environ.get("MIS_TEMP_DIR", str(Path(__file__).resolve().parent.parent / "var" / "sessions")))
ALLOWED_ORIGINS = [
    o.strip()
    for o in os.environ.get(
        "MIS_ALLOWED_ORIGINS",
        "http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173,http://127.0.0.1:5173,https://labs.snatchoindia.com",
    ).split(",")
    if o.strip()
]
RATE_LIMIT_MAX_REQUESTS = int(os.environ.get("MIS_RATE_LIMIT_PER_MIN", "20"))
RATE_LIMIT_WINDOW_SECONDS = 60

app = FastAPI(title="Snatcho Labs MIS Generator API", version="0.1.0", docs_url=None, redoc_url=None)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type"],
)

_rate_buckets: dict[str, deque[float]] = defaultdict(deque)


@app.middleware("http")
async def security_and_rate_limit(request: Request, call_next):
    # Opportunistic cleanup of expired temp sessions
    TMP_ROOT.mkdir(parents=True, exist_ok=True)
    cleanup_expired_sessions(TMP_ROOT, SESSION_TTL_SECONDS)

    if request.url.path in ("/api/inspect", "/api/generate"):
        client_ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip() or (
            request.client.host if request.client else "unknown"
        )
        now = time.time()
        bucket = _rate_buckets[client_ip]
        while bucket and bucket[0] < now - RATE_LIMIT_WINDOW_SECONDS:
            bucket.popleft()
        if len(bucket) >= RATE_LIMIT_MAX_REQUESTS:
            return JSONResponse(
                status_code=429,
                content={"error": "Rate limit reached. Please wait a minute and try again."},
                headers={"Retry-After": "60"},
            )
        bucket.append(now)

    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Cache-Control"] = "private, no-store"
    response.headers["Referrer-Policy"] = "no-referrer"
    return response


class GenerateRequest(BaseModel):
    sessionId: str = Field(min_length=32, max_length=32)
    sheetName: str = Field(min_length=1, max_length=100)
    mappings: dict[str, str]
    title: str | None = Field(default=None, max_length=90)


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "maxUploadBytes": MAX_UPLOAD_BYTES,
        "retentionMinutes": SESSION_TTL_SECONDS // 60,
    }


@app.post("/api/inspect")
async def inspect_workbook(file: UploadFile = File(...)):
    content = await file.read(MAX_UPLOAD_BYTES + 1)
    try:
        safe_name, ext = validate_upload_bytes(file.filename or "", content)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    session_id = uuid.uuid4().hex
    session_dir = ensure_session_dir(TMP_ROOT, session_id)
    session_dir.mkdir(parents=True, exist_ok=True)
    input_path = session_dir / f"input{ext}"
    input_path.write_bytes(content)

    try:
        sheets = read_workbook_sheets(input_path, ext)
        profiles = profile_sheets(sheets)
    except ValueError as exc:
        shutil.rmtree(session_dir, ignore_errors=True)
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        shutil.rmtree(session_dir, ignore_errors=True)
        raise HTTPException(status_code=400, detail="Could not parse this file. Please check it is a valid .xlsx or .csv.") from exc

    meta = {"filename": safe_name, "ext": ext, "createdAt": time.time()}
    (session_dir / "meta.json").write_text(json.dumps(meta), encoding="utf-8")

    return {
        "sessionId": session_id,
        "filename": safe_name,
        "retentionMinutes": SESSION_TTL_SECONDS // 60,
        "roleOptions": ROLE_OPTIONS,
        "sheets": profiles,
    }


@app.post("/api/generate")
def generate_mis(payload: GenerateRequest):
    try:
        session_dir = ensure_session_dir(TMP_ROOT, payload.sessionId)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    meta_path = session_dir / "meta.json"
    if not meta_path.exists():
        raise HTTPException(status_code=404, detail="This session expired or was deleted. Please upload the file again.")

    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    ext = meta["ext"]
    input_path = session_dir / f"input{ext}"
    if not input_path.exists():
        raise HTTPException(status_code=404, detail="Uploaded file is no longer available. Please upload again.")

    allowed_roles = {r["key"] for r in ROLE_OPTIONS}
    cleaned_mappings = {k: (v if v in allowed_roles else "ignore") for k, v in payload.mappings.items()}

    sheets = read_workbook_sheets(input_path, ext)
    if payload.sheetName not in sheets:
        raise HTTPException(status_code=400, detail="Selected sheet was not found in this workbook.")

    analysis = analyze_sheet(sheets[payload.sheetName], payload.sheetName, cleaned_mappings, report_title=payload.title)
    excel_path = session_dir / "mis-report.xlsx"
    pdf_path = session_dir / "mis-summary.pdf"
    build_excel_mis(excel_path, analysis, sheets)
    build_pdf_summary(pdf_path, analysis)

    # Touch session directory timestamp so downloads remain valid during the TTL window
    os.utime(session_dir, None)

    public_summary = {k: v for k, v in analysis.items() if k != "dataframe"}
    return {
        "sessionId": payload.sessionId,
        "filename": meta["filename"],
        "retentionMinutes": SESSION_TTL_SECONDS // 60,
        "downloads": {
            "excel": f"/api/download/{payload.sessionId}/excel",
            "pdf": f"/api/download/{payload.sessionId}/pdf",
        },
        "report": public_summary,
    }


@app.get("/api/download/{session_id}/{kind}")
def download_artifact(session_id: str, kind: str):
    try:
        session_dir = ensure_session_dir(TMP_ROOT, session_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    if kind == "excel":
        target = session_dir / "mis-report.xlsx"
        media_type = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        filename = "Snatcho-Labs-MIS-Report.xlsx"
    elif kind == "pdf":
        target = session_dir / "mis-summary.pdf"
        media_type = "application/pdf"
        filename = "Snatcho-Labs-MIS-Summary.pdf"
    else:
        raise HTTPException(status_code=404, detail="Unknown download format.")

    if not target.exists():
        raise HTTPException(status_code=404, detail="Report expired or not generated yet. Please re-run.")

    return FileResponse(path=str(target), media_type=media_type, filename=filename)


@app.delete("/api/session/{session_id}")
def delete_session(session_id: str):
    try:
        session_dir = ensure_session_dir(TMP_ROOT, session_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    if session_dir.exists():
        shutil.rmtree(session_dir, ignore_errors=True)
    return {"deleted": True}
