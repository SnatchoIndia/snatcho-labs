"""Multi-sheet Excel / CSV reader, column profiler, dataset detector & smart field mapper."""
from __future__ import annotations

import csv
import io
import re
from pathlib import Path
from typing import Any

import openpyxl
import pandas as pd

from .security import MAX_COLS_PER_SHEET, MAX_ROWS_PER_SHEET

# Semantic roles the MIS engine can auto-detect & let users override
ROLE_OPTIONS = [
    {"key": "ignore", "label": "Ignore / Not mapped"},
    {"key": "date", "label": "Date / Period"},
    {"key": "source", "label": "Lead Source / Channel"},
    {"key": "category", "label": "Category / Product / Service"},
    {"key": "status", "label": "Status / Stage"},
    {"key": "amount", "label": "Revenue / Sales / Amount"},
    {"key": "cost", "label": "Cost / Expense"},
    {"key": "profit", "label": "Profit / Margin Amount"},
    {"key": "pending", "label": "Pending / Due Amount"},
    {"key": "quantity", "label": "Count / Quantity / Enquiries"},
    {"key": "converted", "label": "Converted Count"},
    {"key": "followup", "label": "In Follow-up Count"},
    {"key": "dropped", "label": "Dropped / Lost Count"},
    {"key": "staff", "label": "Staff / Owner / Rep"},
    {"key": "entity", "label": "Client / Vendor / Item Name"},
    {"key": "reference", "label": "Reference / Notes"},
]

_ROLE_PATTERNS: list[tuple[str, list[str]]] = [
    ("converted", [r"\bconverted\b", r"\bwon\b", r"\bclosed\s*won\b", r"\bbooked\b"]),
    ("followup", [r"follow\s*-?\s*up", r"\bactive\b", r"\bin\s*progress\b", r"\bopen\b"]),
    ("dropped", [r"\bdropped\b", r"\blost\b", r"\bclosed\s*lost\b", r"\bcancelled\b", r"\bcanceled\b"]),
    ("source", [r"lead\s*source", r"\bsource\b", r"\bchannel\b", r"\breferral\b", r"\butm\b", r"\bcampaign\b"]),
    ("profit", [r"\bprofit\b", r"\bnet\s*margin\b", r"\bearning\b", r"\bgross\s*profit\b", r"\bp&l\b"]),
    ("pending", [r"\bpending\b", r"\bdue\b", r"\boutstanding\b", r"\breceivable\b", r"\bbalance\b", r"\bunpaid\b"]),
    ("cost", [r"\bexpense\b", r"\bcost\b", r"\bspend\b", r"\bpurchase\b", r"\bdebit\b"]),
    ("amount", [r"\bnet\s*sale", r"\bgross\s*sale", r"\bsales\b", r"\brevenue\b", r"\bamount\b", r"\btotal\s*value\b", r"\bturnover\b", r"\bbilling\b", r"\bprice\b", r"\bvalue\b"]),
    ("quantity", [r"\benquir", r"\blead\s*count\b", r"\bcount\b", r"\bqty\b", r"\bquantity\b", r"\bstock\b", r"\bunits?\b", r"\bbookings?\b", r"\borders?\b", r"\btransactions?\b"]),
    ("status", [r"\bstatus\b", r"\bstage\b", r"\bpipeline\b", r"\bstate\b", r"\bremark\b", r"\boutcome\b"]),
    ("date", [r"\bdate\b", r"\bmonth\b", r"\bperiod\b", r"\bcreated\b", r"\btimestamp\b", r"\bday\b", r"\byear\b"]),
    ("staff", [r"\bstaff\b", r"\bowner\b", r"\bexecutive\b", r"\brep\b", r"\bemployee\b", r"\bassigned\b", r"\bsalesperson\b", r"\bagent\b"]),
    ("category", [r"\bcategory\b", r"\btour\s*type\b", r"\bvertical\b", r"\bservice\b", r"\bproduct\b", r"\bdepartment\b", r"\btype\b", r"\bsegment\b", r"\bitem\s*group\b"]),
    ("entity", [r"\bclient\b", r"\bcustomer\b", r"\bvendor\b", r"\bsupplier\b", r"\bparty\b", r"\bname\b", r"\bparticulars\b", r"\bitem\b", r"\baccount\b"]),
    ("reference", [r"\breference\b", r"\bnote\b", r"\bcomment\b", r"\bdescription\b", r"\btag\b"]),
]

DATASET_FAMILY_LABELS = {
    "leads_crm": "Leads & CRM Pipeline",
    "finance_profit": "Finance & Profitability",
    "sales_revenue": "Sales & Revenue",
    "expenses": "Expenses & Transactions",
    "inventory": "Inventory & Stock",
    "general_tabular": "General Business Reporting",
}


def _clean_header(raw: Any, idx: int) -> str:
    text = re.sub(r"\s+", " ", str(raw if raw is not None else "")).strip()
    return text if text else f"Column_{idx + 1}"


def _dedupe_headers(headers: list[str]) -> list[str]:
    seen: dict[str, int] = {}
    out: list[str] = []
    for h in headers:
        key = h.lower()
        count = seen.get(key, 0) + 1
        seen[key] = count
        out.append(h if count == 1 else f"{h} ({count})")
    return out


def _detect_header_row(rows: list[list[Any]]) -> int:
    """Pick the most likely header row within the top 8 non-empty rows."""
    best_idx = 0
    best_score = -1
    for i, row in enumerate(rows[:8]):
        non_empty = [c for c in row if c is not None and str(c).strip() != ""]
        if len(non_empty) < 2:
            continue
        str_cells = sum(1 for c in non_empty if isinstance(c, str) and not _looks_numeric(c))
        score = len(non_empty) * 2 + str_cells * 3
        if score > best_score:
            best_score = score
            best_idx = i
    return best_idx


def _looks_numeric(val: str) -> bool:
    cleaned = re.sub(r"[₹$,\s%]", "", val.strip())
    if not cleaned:
        return False
    try:
        float(cleaned)
        return True
    except ValueError:
        return False


def to_numeric_series(series: pd.Series) -> pd.Series:
    """Coerce currency-formatted strings (₹, $, commas) safely into floats."""
    if pd.api.types.is_numeric_dtype(series):
        return pd.to_numeric(series, errors="coerce")
    cleaned = (
        series.astype(str)
        .str.replace(r"[₹$,\s]", "", regex=True)
        .str.replace(r"^\((.+)\)$", r"-\1", regex=True)
        .replace({"": None, "nan": None, "None": None, "-": None, "—": None})
    )
    return pd.to_numeric(cleaned, errors="coerce")


def read_workbook_sheets(file_path: Path, ext: str) -> dict[str, pd.DataFrame]:
    """Read CSV or multi-sheet XLSX safely into DataFrames."""
    sheets: dict[str, pd.DataFrame] = {}
    if ext == ".csv":
        raw = file_path.read_bytes()
        text = None
        for enc in ("utf-8-sig", "utf-8", "cp1252", "latin-1"):
            try:
                text = raw.decode(enc)
                break
            except UnicodeDecodeError:
                continue
        if text is None:
            raise ValueError("Unable to decode CSV text encoding.")
        sample = text[:4096]
        try:
            dialect = csv.Sniffer().sniff(sample, delimiters=",\t;|")
            sep = dialect.delimiter
        except csv.Error:
            sep = ","
        df = pd.read_csv(io.StringIO(text), sep=sep, dtype=object, nrows=MAX_ROWS_PER_SHEET + 1)
        if len(df) > MAX_ROWS_PER_SHEET:
            raise ValueError(f"CSV exceeds the {MAX_ROWS_PER_SHEET:,} row limit.")
        if len(df.columns) > MAX_COLS_PER_SHEET:
            df = df.iloc[:, :MAX_COLS_PER_SHEET]
        df.columns = _dedupe_headers([_clean_header(c, i) for i, c in enumerate(df.columns)])
        df = df.dropna(how="all").reset_index(drop=True)
        sheets["CSV Data"] = df
        return sheets

    wb = openpyxl.load_workbook(file_path, read_only=True, data_only=True)
    try:
        for name in wb.sheetnames[:15]:
            ws = wb[name]
            rows: list[list[Any]] = []
            for r_idx, row in enumerate(ws.iter_rows(values_only=True)):
                if r_idx >= MAX_ROWS_PER_SHEET + 10:
                    raise ValueError(f"Sheet '{name}' exceeds the {MAX_ROWS_PER_SHEET:,} row limit.")
                rows.append(list(row[:MAX_COLS_PER_SHEET]))
            # Trim completely empty rows
            non_empty_rows = [r for r in rows if any(c is not None and str(c).strip() != "" for c in r)]
            if len(non_empty_rows) < 2:
                continue
            header_idx = _detect_header_row(non_empty_rows)
            header_raw = non_empty_rows[header_idx]
            width = max(len(header_raw), max(len(r) for r in non_empty_rows[header_idx + 1 :]))
            headers = _dedupe_headers([_clean_header(header_raw[i] if i < len(header_raw) else None, i) for i in range(width)])
            data_rows = [r + [None] * (width - len(r)) for r in non_empty_rows[header_idx + 1 :]]
            df = pd.DataFrame(data_rows, columns=headers)
            # Drop completely empty trailing columns
            keep_cols = [c for c in df.columns if df[c].notna().any() and (df[c].astype(str).str.strip() != "").any()]
            if not keep_cols:
                continue
            df = df[keep_cols].reset_index(drop=True)
            sheets[name] = df
    finally:
        wb.close()

    if not sheets:
        raise ValueError("No readable data tables found in this workbook.")
    return sheets


def _guess_column_role(col_name: str, series: pd.Series) -> tuple[str, float]:
    norm = re.sub(r"[_\-]+", " ", col_name.lower()).strip()
    for role, patterns in _ROLE_PATTERNS:
        for pat in patterns:
            if re.search(pat, norm):
                return role, 0.90 if role in ("source", "profit", "converted", "followup", "dropped") else 0.78

    # Content-based fallback when header is vague
    non_null = series.dropna()
    if len(non_null) == 0:
        return "ignore", 0.0
    parsed_dates = pd.to_datetime(non_null.head(80), errors="coerce", format="mixed")
    if parsed_dates.notna().mean() > 0.75:
        return "date", 0.65
    nums = to_numeric_series(non_null.head(80))
    if nums.notna().mean() > 0.85:
        uniq = nums.nunique()
        if uniq >= 5 and nums.abs().median() >= 50:
            return "amount", 0.55
        if uniq >= 1 and nums.min() >= 0 and (nums == nums.round()).all():
            return "quantity", 0.45
    return "ignore", 0.0


def _infer_dtype(series: pd.Series) -> str:
    non_null = series.dropna()
    if len(non_null) == 0:
        return "empty"
    if pd.api.types.is_datetime64_any_dtype(series):
        return "date"
    sample = non_null.head(100)
    parsed_nums = to_numeric_series(sample)
    if parsed_nums.notna().mean() > 0.85:
        return "number"
    parsed_dates = pd.to_datetime(sample, errors="coerce", format="mixed")
    if parsed_dates.notna().mean() > 0.75:
        return "date"
    return "text"


def detect_dataset_family(mappings: dict[str, str], headers: list[str]) -> tuple[str, str]:
    roles = set(mappings.values())
    header_text = " ".join(headers).lower()
    if ({"source", "converted"} <= roles) or ({"source", "dropped"} <= roles) or any(
        k in header_text for k in ("lead", "enquir", "pipeline", "follow up", "followup", "crm")
    ):
        return "leads_crm", DATASET_FAMILY_LABELS["leads_crm"]
    if "profit" in roles or ("amount" in roles and "cost" in roles):
        return "finance_profit", DATASET_FAMILY_LABELS["finance_profit"]
    if any(k in header_text for k in ("stock", "inventory", "sku", "warehouse", "reorder")):
        return "inventory", DATASET_FAMILY_LABELS["inventory"]
    if "cost" in roles or any(k in header_text for k in ("expense", "voucher", "reimbursement")):
        return "expenses", DATASET_FAMILY_LABELS["expenses"]
    if "amount" in roles or any(k in header_text for k in ("sale", "revenue", "invoice", "billing")):
        return "sales_revenue", DATASET_FAMILY_LABELS["sales_revenue"]
    return "general_tabular", DATASET_FAMILY_LABELS["general_tabular"]


def profile_sheets(sheets: dict[str, pd.DataFrame]) -> list[dict[str, Any]]:
    profiles: list[dict[str, Any]] = []
    for sheet_name, df in sheets.items():
        columns_info: list[dict[str, Any]] = []
        mappings: dict[str, str] = {}
        used_singleton_roles: set[str] = set()
        for col in df.columns:
            series = df[col]
            dtype = _infer_dtype(series)
            missing = int(series.isna().sum() + (series.astype(str).str.strip() == "").sum())
            # avoid double-counting NaN stringified as "nan"
            real_missing = int(series.isna().sum())
            blank_str = int(series.dropna().astype(str).str.strip().eq("").sum())
            missing_total = min(len(df), real_missing + blank_str)
            unique_count = int(series.dropna().nunique())
            role, conf = _guess_column_role(col, series)
            if role in ("date", "source", "status", "amount", "profit", "cost", "pending", "converted", "followup", "dropped"):
                if role in used_singleton_roles:
                    # Keep the first best match as primary, mark duplicates for review
                    role = "ignore"
                    conf = 0.0
                else:
                    used_singleton_roles.add(role)
            mappings[col] = role
            samples = [str(v)[:40] for v in series.dropna().head(3).tolist()]
            columns_info.append(
                {
                    "name": col,
                    "dtype": dtype,
                    "missing": missing_total,
                    "missingPct": round((missing_total / len(df)) * 100, 1) if len(df) else 0.0,
                    "unique": unique_count,
                    "samples": samples,
                    "suggestedRole": role,
                    "confidence": conf,
                }
            )
            _ = missing  # silence linter

        # Date range if a date column was detected
        date_range = None
        date_col = next((c for c, r in mappings.items() if r == "date"), None)
        if date_col:
            parsed = pd.to_datetime(df[date_col], errors="coerce", format="mixed").dropna()
            if not parsed.empty:
                date_range = {
                    "min": parsed.min().strftime("%Y-%m-%d"),
                    "max": parsed.max().strftime("%Y-%m-%d"),
                }

        duplicate_rows = int(df.duplicated().sum())
        family, family_label = detect_dataset_family(mappings, list(df.columns))
        profiles.append(
            {
                "sheetName": sheet_name,
                "rowCount": int(len(df)),
                "columnCount": int(len(df.columns)),
                "duplicateRows": duplicate_rows,
                "dateRange": date_range,
                "datasetFamily": family,
                "datasetFamilyLabel": family_label,
                "columns": columns_info,
                "mappings": mappings,
            }
        )
    return profiles
