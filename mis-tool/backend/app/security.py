"""Security helpers: safe file validation, OOXML archive checks, formula neutralization, and TTL cleanup."""
from __future__ import annotations

import os
import re
import shutil
import time
import zipfile
from io import BytesIO
from pathlib import Path
from typing import Iterable

ALLOWED_EXTENSIONS = {".xlsx", ".csv"}
MAX_UPLOAD_BYTES = 15 * 1024 * 1024  # 15 MiB default ceiling
MAX_ZIP_ENTRIES = 250
MAX_UNCOMPRESSED_BYTES = 100 * 1024 * 1024  # 100 MiB zip-bomb guard
MAX_COMPRESSION_RATIO = 120.0
MAX_ROWS_PER_SHEET = 50_000
MAX_COLS_PER_SHEET = 120
SESSION_TTL_SECONDS = 30 * 60  # 30 minutes automatic retention expiry

_FORMULA_PREFIXES = ("=", "+", "-", "@", "\t", "\r")


def sanitize_filename(name: str, default: str = "workbook.xlsx") -> str:
    base = os.path.basename(name or default).strip()
    base = re.sub(r"[^A-Za-z0-9._-]+", "_", base).strip("._")
    if not base:
        return default
    return base[:100]


def safe_sheet_name(name: str, fallback: str = "Data", used: set[str] | None = None) -> str:
    cleaned = re.sub(r"[:\\/?*\[\]]+", " ", str(name or fallback)).strip()
    cleaned = re.sub(r"\s+", " ", cleaned)[:31] or fallback
    if used is None:
        return cleaned
    candidate = cleaned
    idx = 2
    while candidate.lower() in {u.lower() for u in used}:
        suffix = f" {idx}"
        candidate = f"{cleaned[: 31 - len(suffix)]}{suffix}"
        idx += 1
    used.add(candidate)
    return candidate


def neutralize_cell(value):
    """Prevent spreadsheet formula injection when exporting untrusted text cells."""
    if isinstance(value, str) and value and value.startswith(_FORMULA_PREFIXES):
        return "'" + value
    return value


def validate_upload_bytes(filename: str, content: bytes) -> tuple[str, str]:
    """Validate extension, size, and archive safety. Returns (safe_name, ext)."""
    safe_name = sanitize_filename(filename)
    ext = Path(safe_name).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise ValueError(
            "Unsupported file type. Please upload a macro-free Excel workbook (.xlsx) or CSV (.csv)."
        )
    if not content:
        raise ValueError("The uploaded file is empty.")
    if len(content) > MAX_UPLOAD_BYTES:
        raise ValueError(
            f"File exceeds the {MAX_UPLOAD_BYTES // (1024 * 1024)} MB upload limit."
        )

    if ext == ".xlsx":
        _validate_xlsx_archive(content)
    else:
        # Basic binary/null-byte check for CSV
        if b"\x00" in content[:4096]:
            raise ValueError("The CSV file appears to contain binary data.")
    return safe_name, ext


def _validate_xlsx_archive(content: bytes) -> None:
    if not content.startswith(b"PK"):
        raise ValueError("This file is not a valid .xlsx Excel workbook.")
    try:
        with zipfile.ZipFile(BytesIO(content)) as zf:
            infos = zf.infolist()
            if len(infos) > MAX_ZIP_ENTRIES:
                raise ValueError("Workbook archive contains too many internal files.")
            total_uncompressed = 0
            names = set()
            for info in infos:
                lower = info.filename.lower()
                names.add(lower)
                if ".." in info.filename or info.filename.startswith("/"):
                    raise ValueError("Workbook contains unsafe archive paths.")
                if lower.endswith("vbaproject.bin") or "vbaproject" in lower:
                    raise ValueError(
                        "Macro-enabled workbooks are not executed here. Please save as macro-free .xlsx."
                    )
                total_uncompressed += info.file_size
                if total_uncompressed > MAX_UNCOMPRESSED_BYTES:
                    raise ValueError("Workbook expands beyond the safe processing limit.")
                if info.compress_size > 0 and (info.file_size / info.compress_size) > MAX_COMPRESSION_RATIO:
                    raise ValueError("Workbook compression ratio exceeds safety limits.")
            if not any(n.startswith("xl/") for n in names):
                raise ValueError("Archive does not look like a valid Excel .xlsx workbook.")
    except zipfile.BadZipFile as exc:
        raise ValueError("This Excel file is corrupted or password-protected.") from exc


def cleanup_expired_sessions(base_dir: Path, ttl_seconds: int = SESSION_TTL_SECONDS, now: float | None = None) -> int:
    """Delete temporary session directories older than ttl_seconds."""
    if not base_dir.exists():
        return 0
    cutoff = (now if now is not None else time.time()) - ttl_seconds
    removed = 0
    for child in base_dir.iterdir():
        if not child.is_dir():
            continue
        try:
            if child.stat().st_mtime < cutoff:
                shutil.rmtree(child, ignore_errors=True)
                removed += 1
        except OSError:
            continue
    return removed


def ensure_session_dir(base_dir: Path, session_id: str) -> Path:
    if not re.fullmatch(r"[0-9a-f]{32}", session_id):
        raise ValueError("Invalid session identifier.")
    target = (base_dir / session_id).resolve()
    if target.parent != base_dir.resolve():
        raise ValueError("Invalid session path.")
    return target


def iter_safe_row(values: Iterable):
    return [neutralize_cell(v) for v in values]
