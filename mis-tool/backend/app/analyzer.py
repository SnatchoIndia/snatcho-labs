"""Deterministic MIS analysis engine — builds KPIs, breakdowns, pipeline, trends & checks."""
from __future__ import annotations

from typing import Any

import pandas as pd

from .profiler import DATASET_FAMILY_LABELS, detect_dataset_family, to_numeric_series

_CONVERTED_WORDS = ("converted", "won", "closed won", "booked", "completed", "paid", "closed")
_FOLLOWUP_WORDS = ("follow", "in progress", "active", "open", "pending", "contacted", "negotiation", "warm", "hot")
_DROPPED_WORDS = ("drop", "lost", "cancel", "rejected", "dead", "junk", "invalid", "closed lost")


def _classify_status(raw: Any) -> str:
    if raw is None or str(raw).strip() == "":
        return "No Status"
    text = str(raw).strip().lower()
    if any(w in text for w in _CONVERTED_WORDS):
        return "Converted"
    if any(w in text for w in _DROPPED_WORDS):
        return "Dropped"
    if any(w in text for w in _FOLLOWUP_WORDS):
        return "In Follow-up"
    return "Other"


def _clean_num(value: Any) -> float | None:
    if value is None or pd.isna(value):
        return None
    f = float(value)
    return round(f, 2)


def _find_col(mappings: dict[str, str], role: str) -> str | None:
    return next((col for col, r in mappings.items() if r == role), None)


def _is_total_row(row: pd.Series) -> bool:
    for v in row.iloc[:3]:
        s = str(v if v is not None else "").strip().lower()
        if s in ("total", "grand total", "subtotal", "sub total", "summary"):
            return True
    return False


def analyze_sheet(
    df: pd.DataFrame,
    sheet_name: str,
    mappings: dict[str, str],
    report_title: str | None = None,
) -> dict[str, Any]:
    """Compute strictly data-backed KPIs, breakdowns, trends & reconciliation checks."""
    # Exclude obvious pre-computed total rows from double counting
    total_rows_excluded = 0
    if len(df) > 0:
        mask_total = df.apply(_is_total_row, axis=1)
        total_rows_excluded = int(mask_total.sum())
        work = df.loc[~mask_total].copy().reset_index(drop=True)
    else:
        work = df.copy()

    family, family_label = detect_dataset_family(mappings, list(work.columns))

    c_date = _find_col(mappings, "date")
    c_source = _find_col(mappings, "source")
    c_category = _find_col(mappings, "category")
    c_status = _find_col(mappings, "status")
    c_amount = _find_col(mappings, "amount")
    c_cost = _find_col(mappings, "cost")
    c_profit = _find_col(mappings, "profit")
    c_pending = _find_col(mappings, "pending")
    c_qty = _find_col(mappings, "quantity")
    c_converted = _find_col(mappings, "converted")
    c_followup = _find_col(mappings, "followup")
    c_dropped = _find_col(mappings, "dropped")
    c_staff = _find_col(mappings, "staff")
    c_entity = _find_col(mappings, "entity")

    # Numeric coercion where mapped
    def num_col(col: str | None) -> pd.Series | None:
        if not col or col not in work.columns:
            return None
        return to_numeric_series(work[col])

    s_amount = num_col(c_amount)
    s_cost = num_col(c_cost)
    s_profit = num_col(c_profit)
    s_pending = num_col(c_pending)
    s_qty = num_col(c_qty)
    s_conv = num_col(c_converted)
    s_follow = num_col(c_followup)
    s_drop = num_col(c_dropped)

    # Derive profit ONLY if both amount and cost are mapped and profit is not
    derived_profit = False
    if s_profit is None and s_amount is not None and s_cost is not None:
        s_profit = s_amount.fillna(0) - s_cost.fillna(0)
        derived_profit = True

    row_count = int(len(work))
    duplicate_rows = int(work.duplicated().sum())

    # Totals
    total_amount = _clean_num(s_amount.sum()) if s_amount is not None and s_amount.notna().any() else None
    total_cost = _clean_num(s_cost.sum()) if s_cost is not None and s_cost.notna().any() else None
    total_profit = _clean_num(s_profit.sum()) if s_profit is not None and s_profit.notna().any() else None
    total_pending = _clean_num(s_pending.sum()) if s_pending is not None and s_pending.notna().any() else None
    total_qty = _clean_num(s_qty.sum()) if s_qty is not None and s_qty.notna().any() else None
    margin_pct = (
        round((total_profit / total_amount) * 100, 2)
        if (total_profit is not None and total_amount is not None and total_amount != 0)
        else None
    )

    # Status buckets (from numeric columns OR row-level status text)
    pipeline_rows: list[dict[str, Any]] = []
    status_counts = {"Converted": 0, "In Follow-up": 0, "Dropped": 0, "No Status": 0, "Other": 0}
    has_pipeline = False

    if s_conv is not None or s_follow is not None or s_drop is not None:
        has_pipeline = True
        status_counts["Converted"] = int(round(s_conv.fillna(0).sum())) if s_conv is not None else 0
        status_counts["In Follow-up"] = int(round(s_follow.fillna(0).sum())) if s_follow is not None else 0
        status_counts["Dropped"] = int(round(s_drop.fillna(0).sum())) if s_drop is not None else 0
        enq_total = int(round(total_qty)) if total_qty is not None else row_count
        status_counts["No Status"] = max(
            0, enq_total - status_counts["Converted"] - status_counts["In Follow-up"] - status_counts["Dropped"]
        )
    elif c_status and c_status in work.columns:
        has_pipeline = True
        classified = work[c_status].map(_classify_status)
        vc = classified.value_counts().to_dict()
        for k in status_counts:
            status_counts[k] = int(vc.get(k, 0))
        work["_status_bucket"] = classified

    # Build KPI cards (strictly data-backed)
    kpis: list[dict[str, Any]] = []
    if family == "leads_crm":
        enquiries = int(round(total_qty)) if total_qty is not None else row_count
        kpis.append({"label": "Total Enquiries", "value": enquiries, "format": "count", "tone": "navy"})
        if has_pipeline:
            conv = status_counts["Converted"]
            kpis.append({"label": "Converted", "value": conv, "format": "count", "tone": "emerald"})
            conv_rate = round((conv / enquiries) * 100, 1) if enquiries > 0 else 0.0
            kpis.append({"label": "Conversion Rate", "value": conv_rate, "format": "percent", "tone": "teal"})
            kpis.append({"label": "In Follow-up", "value": status_counts["In Follow-up"], "format": "count", "tone": "amber"})
            kpis.append({"label": "Dropped", "value": status_counts["Dropped"], "format": "count", "tone": "red"})
        if total_profit is not None:
            kpis.append({"label": "Total Profit", "value": total_profit, "format": "inr", "tone": "emerald"})
        elif total_amount is not None:
            kpis.append({"label": "Total Amount", "value": total_amount, "format": "inr", "tone": "teal"})
        if total_pending is not None:
            kpis.append({"label": "Billing Pending", "value": total_pending, "format": "inr", "tone": "amber"})
    else:
        kpis.append({"label": "Records Analyzed", "value": row_count, "format": "count", "tone": "navy"})
        if total_amount is not None:
            kpis.append({"label": "Total Sales / Amount", "value": total_amount, "format": "inr", "tone": "teal"})
        if total_cost is not None:
            kpis.append({"label": "Total Cost / Expense", "value": total_cost, "format": "inr", "tone": "amber"})
        if total_profit is not None:
            kpis.append(
                {
                    "label": "Total Profit" + (" (Derived)" if derived_profit else ""),
                    "value": total_profit,
                    "format": "inr",
                    "tone": "emerald",
                }
            )
        if margin_pct is not None:
            kpis.append({"label": "Profit Margin", "value": margin_pct, "format": "percent", "tone": "navy"})
        if total_pending is not None:
            kpis.append({"label": "Pending / Due", "value": total_pending, "format": "inr", "tone": "amber"})
        if total_qty is not None and total_amount is None:
            kpis.append({"label": "Total Quantity", "value": total_qty, "format": "count", "tone": "teal"})

    # Helper for dimensional breakdowns
    def build_breakdown(dim_col: str | None, limit: int = 15) -> list[dict[str, Any]]:
        if not dim_col or dim_col not in work.columns:
            return []
        grp_df = pd.DataFrame({"dim": work[dim_col].fillna("Unspecified").astype(str).str.strip().replace("", "Unspecified")})
        grp_df["records"] = 1
        if s_qty is not None:
            grp_df["qty"] = s_qty.fillna(0)
        if s_amount is not None:
            grp_df["amount"] = s_amount.fillna(0)
        if s_cost is not None:
            grp_df["cost"] = s_cost.fillna(0)
        if s_profit is not None:
            grp_df["profit"] = s_profit.fillna(0)
        if s_pending is not None:
            grp_df["pending"] = s_pending.fillna(0)
        if s_conv is not None:
            grp_df["converted"] = s_conv.fillna(0)
        if s_follow is not None:
            grp_df["followup"] = s_follow.fillna(0)
        if s_drop is not None:
            grp_df["dropped"] = s_drop.fillna(0)
        elif "_status_bucket" in work.columns:
            grp_df["converted"] = (work["_status_bucket"] == "Converted").astype(int)
            grp_df["followup"] = (work["_status_bucket"] == "In Follow-up").astype(int)
            grp_df["dropped"] = (work["_status_bucket"] == "Dropped").astype(int)
            grp_df["no_status"] = (work["_status_bucket"] == "No Status").astype(int)

        agg = grp_df.groupby("dim", as_index=False).sum(numeric_only=True)
        sort_key = "profit" if "profit" in agg.columns else ("amount" if "amount" in agg.columns else ("qty" if "qty" in agg.columns else "records"))
        agg = agg.sort_values(sort_key, ascending=False).head(limit)

        out: list[dict[str, Any]] = []
        for _, r in agg.iterrows():
            entry: dict[str, Any] = {"name": str(r["dim"]), "records": int(r["records"])}
            if "qty" in agg.columns:
                entry["qty"] = round(float(r["qty"]), 2)
            if "amount" in agg.columns:
                entry["amount"] = round(float(r["amount"]), 2)
            if "cost" in agg.columns:
                entry["cost"] = round(float(r["cost"]), 2)
            if "profit" in agg.columns:
                entry["profit"] = round(float(r["profit"]), 2)
            if "pending" in agg.columns:
                entry["pending"] = round(float(r["pending"]), 2)
            if "converted" in agg.columns:
                entry["converted"] = int(round(float(r["converted"])))
            if "followup" in agg.columns:
                entry["followup"] = int(round(float(r["followup"])))
            if "dropped" in agg.columns:
                entry["dropped"] = int(round(float(r["dropped"])))
            if "no_status" in agg.columns:
                entry["noStatus"] = int(round(float(r["no_status"])))
            base = entry.get("qty", entry["records"])
            if "converted" in entry and base > 0:
                entry["conversionPct"] = round((entry["converted"] / base) * 100, 1)
            if "dropped" in entry and base > 0:
                entry["dropPct"] = round((entry["dropped"] / base) * 100, 1)
            if "profit" in entry and entry.get("amount"):
                entry["marginPct"] = round((entry["profit"] / entry["amount"]) * 100, 1)
            out.append(entry)
        return out

    primary_dim = c_source or c_category or c_entity or c_staff
    primary_dim_label = primary_dim or "Category"
    primary_breakdown = build_breakdown(primary_dim, limit=15)

    secondary_dim = None
    if c_category and c_category != primary_dim:
        secondary_dim = c_category
    elif c_staff and c_staff != primary_dim:
        secondary_dim = c_staff
    elif c_entity and c_entity != primary_dim:
        secondary_dim = c_entity
    secondary_breakdown = build_breakdown(secondary_dim, limit=12)

    if has_pipeline and c_source:
        pipeline_rows = build_breakdown(c_source, limit=15)
    elif has_pipeline and c_category:
        pipeline_rows = build_breakdown(c_category, limit=15)

    # Monthly trend if date column exists
    trends: list[dict[str, Any]] = []
    date_range = None
    if c_date and c_date in work.columns:
        parsed_dates = pd.to_datetime(work[c_date], errors="coerce", format="mixed")
        valid_dates = parsed_dates.dropna()
        if not valid_dates.empty:
            date_range = {
                "min": valid_dates.min().strftime("%Y-%m-%d"),
                "max": valid_dates.max().strftime("%Y-%m-%d"),
            }
            t_df = pd.DataFrame({"month": parsed_dates.dt.to_period("M").astype(str), "records": 1})
            t_df = t_df[t_df["month"] != "NaT"].copy()
            if s_amount is not None:
                t_df["amount"] = s_amount.loc[t_df.index].fillna(0)
            if s_profit is not None:
                t_df["profit"] = s_profit.loc[t_df.index].fillna(0)
            if s_cost is not None:
                t_df["cost"] = s_cost.loc[t_df.index].fillna(0)
            if s_qty is not None:
                t_df["qty"] = s_qty.loc[t_df.index].fillna(0)
            t_agg = t_df.groupby("month", as_index=False).sum(numeric_only=True).sort_values("month")
            for _, r in t_agg.iterrows():
                item: dict[str, Any] = {"period": str(r["month"]), "records": int(r["records"])}
                for key in ("amount", "profit", "cost", "qty"):
                    if key in t_agg.columns:
                        item[key] = round(float(r[key]), 2)
                trends.append(item)

    # Data-quality & reconciliation checks
    checks: list[dict[str, Any]] = []
    if total_rows_excluded > 0:
        checks.append(
            {
                "check": "Pre-existing total rows excluded",
                "status": "INFO",
                "value": total_rows_excluded,
                "note": "Rows labelled Total/Grand Total/Subtotal were excluded to prevent double counting.",
            }
        )
    if duplicate_rows > 0:
        checks.append(
            {
                "check": "Duplicate rows detected",
                "status": "REVIEW",
                "value": duplicate_rows,
                "note": "Exact duplicate rows exist in the selected sheet. Review source data if unintended.",
            }
        )
    else:
        checks.append({"check": "Duplicate rows check", "status": "PASS", "value": 0, "note": "No exact duplicate rows found."})

    # Missing cell summary on mapped columns
    for col, role in mappings.items():
        if role == "ignore" or col not in work.columns:
            continue
        real_missing = int(work[col].isna().sum() + work[col].dropna().astype(str).str.strip().eq("").sum())
        if real_missing > 0:
            checks.append(
                {
                    "check": f"Blank values in '{col}'",
                    "status": "REVIEW",
                    "value": real_missing,
                    "note": f"Mapped as '{role}'. {real_missing} blank cell(s) excluded from numeric totals.",
                }
            )

    if has_pipeline and status_counts["No Status"] > 0:
        checks.append(
            {
                "check": "Leads/records with no status",
                "status": "REVIEW",
                "value": status_counts["No Status"],
                "note": "Records could not be classified as Converted, In Follow-up, or Dropped.",
            }
        )

    # Reconciliation: primary breakdown sum vs overall total
    if primary_breakdown and total_amount is not None:
        bd_sum = round(sum(r.get("amount", 0) for r in primary_breakdown), 2)
        if len(primary_breakdown) < 15:
            diff = round(bd_sum - total_amount, 2)
            checks.append(
                {
                    "check": f"Reconciliation: {primary_dim_label} amounts vs total",
                    "status": "PASS" if abs(diff) <= 1.0 else "REVIEW",
                    "value": diff,
                    "note": f"Breakdown sum: {bd_sum:,.2f} vs sheet total: {total_amount:,.2f}.",
                }
            )
    if s_amount is not None and (s_amount < 0).any():
        neg_count = int((s_amount < 0).sum())
        checks.append(
            {
                "check": "Negative amount values",
                "status": "REVIEW",
                "value": neg_count,
                "note": "May represent refunds, discounts, or reversals — please verify.",
            }
        )

    # Explanatory notes about what could NOT be computed
    notes: list[str] = []
    if derived_profit:
        notes.append("Profit was calculated as Amount minus Cost because no separate Profit column was mapped.")
    if c_date is None:
        notes.append("No Date column was mapped, so monthly trend charts were omitted.")
    if total_amount is None and total_profit is None:
        notes.append("No numeric Amount or Profit column was mapped; showing record/count-based MIS summaries only.")

    title = (report_title or "").strip() or f"{DATASET_FAMILY_LABELS.get(family, 'Business')} MIS Report"

    return {
        "title": title,
        "sheetName": sheet_name,
        "datasetFamily": family,
        "datasetFamilyLabel": family_label,
        "rowCount": row_count,
        "dateRange": date_range,
        "mappings": mappings,
        "kpis": kpis,
        "primaryDimensionLabel": primary_dim_label,
        "primaryBreakdown": primary_breakdown,
        "secondaryDimensionLabel": secondary_dim,
        "secondaryBreakdown": secondary_breakdown,
        "hasPipeline": has_pipeline,
        "statusCounts": status_counts,
        "pipelineRows": pipeline_rows,
        "trends": trends,
        "checks": checks,
        "notes": notes,
        "totals": {
            "amount": total_amount,
            "cost": total_cost,
            "profit": total_profit,
            "pending": total_pending,
            "quantity": total_qty,
            "marginPct": margin_pct,
        },
        "dataframe": work,
    }
