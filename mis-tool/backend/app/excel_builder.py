"""Macro-free professional Excel (.xlsx) MIS workbook generator using xlsxwriter."""
from __future__ import annotations

from pathlib import Path
from typing import Any

import pandas as pd
import xlsxwriter
from xlsxwriter.utility import xl_col_to_name

from .security import neutralize_cell, safe_sheet_name

# Snatcho Labs executive palette (aligned with website brand + Lead_Dashboard_Macro quality)
DEEP_TEAL = "#071717"
TEAL = "#0F766E"
EMERALD = "#00D99F"
MINT_BG = "#E8F3F0"
SOFT_ROW = "#F6F8F7"
BORDER = "#D1DBD7"
MUTED = "#5E6E68"
AMBER_BG = "#FEF3C7"
RED_BG = "#FECACA"
GREEN_BG = "#BBF7D0"
SLATE_LINE = "#94A3B8"


def _fmt_num_kind(fmt_type: str) -> str:
    if fmt_type == "inr":
        return "₹#,##0;[Red]-₹#,##0;-"
    if fmt_type == "percent":
        return '0.0"%"'
    return "#,##0"


def build_excel_mis(
    output_path: Path,
    analysis: dict[str, Any],
    all_sheets: dict[str, pd.DataFrame],
) -> Path:
    """Build a polished, print-ready, macro-free .xlsx MIS workbook."""
    wb = xlsxwriter.Workbook(str(output_path), {"strings_to_numbers": False, "nan_inf_to_errors": True})

    def f(**kw):
        base = {"font_name": "Calibri", "font_size": 10, "valign": "vcenter"}
        base.update(kw)
        return wb.add_format(base)

    f_banner = f(bold=True, font_size=18, font_color="white", bg_color=DEEP_TEAL, indent=1)
    f_sub = f(italic=True, font_size=9.5, font_color=MUTED, bg_color=SOFT_ROW, indent=1, bottom=2, bottom_color=EMERALD)
    f_section = f(bold=True, font_size=12, font_color=DEEP_TEAL, bottom=2, bottom_color=TEAL)
    f_head = f(bold=True, font_color="white", bg_color=TEAL, border=1, border_color=TEAL, align="center", text_wrap=True)
    f_head_dark = f(bold=True, font_color="white", bg_color=DEEP_TEAL, border=1, border_color=DEEP_TEAL, align="center", text_wrap=True)
    f_txt = f(border=1, border_color=BORDER)
    f_txt_alt = f(border=1, border_color=BORDER, bg_color=SOFT_ROW)
    f_num = f(border=1, border_color=BORDER, num_format="#,##0;[Red]-#,##0;-", align="right")
    f_inr = f(border=1, border_color=BORDER, num_format="₹#,##0;[Red]-₹#,##0;-", align="right")
    f_pct = f(border=1, border_color=BORDER, num_format="0.0%;[Red]-0.0%;-", align="right")
    f_total_txt = f(bold=True, bg_color=MINT_BG, border=1, border_color=TEAL)
    f_total_num = f(bold=True, bg_color=MINT_BG, border=1, border_color=TEAL, num_format="#,##0;[Red]-#,##0;-", align="right")
    f_total_inr = f(bold=True, bg_color=MINT_BG, border=1, border_color=TEAL, num_format="₹#,##0;[Red]-₹#,##0;-", align="right")
    f_total_pct = f(bold=True, bg_color=MINT_BG, border=1, border_color=TEAL, num_format="0.0%;[Red]-0.0%;-", align="right")

    tone_colors = {
        "navy": DEEP_TEAL,
        "teal": TEAL,
        "emerald": "#047857",
        "amber": "#B45309",
        "red": "#B91C1C",
    }

    used_names: set[str] = set()
    ws_dash = wb.add_worksheet(safe_sheet_name("Dashboard", used=used_names))
    ws_checks = wb.add_worksheet(safe_sheet_name("Data Checks", used=used_names))
    ws_dash.set_tab_color(DEEP_TEAL)
    ws_checks.set_tab_color("#D97706")

    # ------------------------------------------------------------------
    # DASHBOARD SHEET
    # ------------------------------------------------------------------
    ws_dash.hide_gridlines(2)
    ws_dash.set_column("A:A", 2)
    ws_dash.set_column("B:B", 28)
    ws_dash.set_column("C:H", 16)
    ws_dash.set_column("I:I", 2)

    ws_dash.set_row(0, 8)
    ws_dash.set_row(1, 34)
    ws_dash.merge_range("B2:H2", analysis["title"].upper(), f_banner)
    subtitle_parts = [f"Dataset: {analysis['datasetFamilyLabel']}", f"Sheet: {analysis['sheetName']}", f"Rows: {analysis['rowCount']:,}"]
    if analysis.get("dateRange"):
        subtitle_parts.append(f"Period: {analysis['dateRange']['min']} to {analysis['dateRange']['max']}")
    ws_dash.set_row(2, 20)
    ws_dash.merge_range("B3:H3", "  |  ".join(subtitle_parts), f_sub)

    # KPI Cards (max 7 across B..H)
    kpis = analysis["kpis"][:7]
    ws_dash.set_row(4, 18)
    ws_dash.set_row(5, 34)
    for idx, kpi in enumerate(kpis):
        col_letter = xl_col_to_name(1 + idx)
        bar_color = tone_colors.get(kpi.get("tone", "teal"), TEAL)
        f_lbl = f(font_size=8.5, bold=True, font_color="white", bg_color=bar_color, align="center", top=2, top_color="white", left=2, left_color="white", right=2, right_color="white")
        f_val = f(font_size=15, bold=True, font_color="white", bg_color=bar_color, align="center", num_format=_fmt_num_kind(kpi["format"]), bottom=2, bottom_color="white", left=2, left_color="white", right=2, right_color="white")
        ws_dash.write(f"{col_letter}5", kpi["label"], f_lbl)
        val = kpi["value"]
        ws_dash.write_number(f"{col_letter}6", float(val) if val is not None else 0, f_val)

    cursor_row = 7

    # 1. Primary Breakdown Table
    primary = analysis["primaryBreakdown"]
    if primary:
        cursor_row += 1
        ws_dash.merge_range(cursor_row, 1, cursor_row, 7, f"Performance by {analysis['primaryDimensionLabel']}", f_section)
        cursor_row += 1

        has_amt = any("amount" in r for r in primary)
        has_prof = any("profit" in r for r in primary)
        has_conv = any("converted" in r for r in primary)
        has_pend = any("pending" in r for r in primary)
        has_qty = any("qty" in r for r in primary)

        headers = [analysis["primaryDimensionLabel"], "Count"]
        col_kinds = ["txt", "num"]
        if has_conv:
            headers += ["Converted", "Conv %"]
            col_kinds += ["num", "pct"]
        if has_amt:
            headers.append("Sales / Amount")
            col_kinds.append("inr")
        if has_prof:
            headers.append("Profit")
            col_kinds.append("inr")
        if has_amt and has_prof:
            headers.append("Margin %")
            col_kinds.append("pct")
        if has_pend:
            headers.append("Pending")
            col_kinds.append("inr")

        header_r = cursor_row
        for ci, h in enumerate(headers):
            ws_dash.write(header_r, 1 + ci, h, f_head_dark)
        cursor_row += 1
        data_start = cursor_row
        for ri, row in enumerate(primary):
            alt = ri % 2 == 1
            c_txt = f_txt_alt if alt else f_txt
            vals: list[tuple[Any, str]] = [
                (neutralize_cell(row["name"]), "txt"),
                (row.get("qty", row["records"]) if has_qty else row["records"], "num"),
            ]
            if has_conv:
                vals.append((row.get("converted", 0), "num"))
                excel_r = cursor_row + 1
                vals.append((f"=IF(C{excel_r}=0,0,D{excel_r}/C{excel_r})", "pct"))
            if has_amt:
                vals.append((row.get("amount", 0), "inr"))
            if has_prof:
                vals.append((row.get("profit", 0), "inr"))
            if has_amt and has_prof:
                amt_col_i = headers.index("Sales / Amount")
                prof_col_i = headers.index("Profit")
                a_col = xl_col_to_name(1 + amt_col_i)
                p_col = xl_col_to_name(1 + prof_col_i)
                excel_r = cursor_row + 1
                vals.append((f"=IFERROR({p_col}{excel_r}/{a_col}{excel_r},0)", "pct"))
            if has_pend:
                vals.append((row.get("pending", 0), "inr"))

            for ci, (val, kind) in enumerate(vals):
                if isinstance(val, str) and val.startswith("="):
                    ws_dash.write_formula(cursor_row, 1 + ci, val, f_pct if kind == "pct" else f_num)
                elif kind == "txt":
                    ws_dash.write(cursor_row, 1 + ci, val, c_txt)
                elif kind == "inr":
                    ws_dash.write_number(cursor_row, 1 + ci, float(val), f_inr)
                else:
                    ws_dash.write_number(cursor_row, 1 + ci, float(val), f_num)
            cursor_row += 1

        data_end = cursor_row - 1
        # Total row with real Excel formulas
        ws_dash.write(cursor_row, 1, "Total", f_total_txt)
        for ci, kind in enumerate(col_kinds[1:], start=1):
            col_l = xl_col_to_name(1 + ci)
            if kind == "pct":
                if headers[ci] == "Conv %":
                    ws_dash.write_formula(cursor_row, 1 + ci, f"=IF(C{cursor_row + 1}=0,0,D{cursor_row + 1}/C{cursor_row + 1})", f_total_pct)
                else:
                    amt_l = xl_col_to_name(1 + headers.index("Sales / Amount"))
                    prof_l = xl_col_to_name(1 + headers.index("Profit"))
                    ws_dash.write_formula(cursor_row, 1 + ci, f"=IFERROR({prof_l}{cursor_row + 1}/{amt_l}{cursor_row + 1},0)", f_total_pct)
            else:
                ws_dash.write_formula(cursor_row, 1 + ci, f"=SUM({col_l}{data_start + 1}:{col_l}{data_end + 1})", f_total_inr if kind == "inr" else f_total_num)

        # Conditional data bar on primary metric column
        bar_col = 1 + (headers.index("Profit") if "Profit" in headers else (headers.index("Sales / Amount") if "Sales / Amount" in headers else 1))
        ws_dash.conditional_format(data_start, bar_col, data_end, bar_col, {"type": "data_bar", "bar_color": "#5EEAD4", "bar_solid": True})

        primary_chart_meta = {
            "start_row": data_start,
            "end_row": data_end,
            "headers": headers,
        }
        cursor_row += 2
    else:
        primary_chart_meta = None

    # 2. CRM Pipeline table (if leads/status available)
    pipe_chart_meta = None
    if analysis["hasPipeline"] and analysis["pipelineRows"]:
        ws_dash.merge_range(cursor_row, 1, cursor_row, 7, "Pipeline Status Summary", f_section)
        cursor_row += 1
        p_headers = [analysis["primaryDimensionLabel"], "Total", "Converted", "In Follow-up", "Dropped", "No Status", "Drop %"]
        for ci, h in enumerate(p_headers):
            ws_dash.write(cursor_row, 1 + ci, h, f_head)
        cursor_row += 1
        p_start = cursor_row
        for ri, row in enumerate(analysis["pipelineRows"]):
            c_txt = f_txt_alt if ri % 2 == 1 else f_txt
            total_val = row.get("qty", row["records"])
            conv_v = row.get("converted", 0)
            foll_v = row.get("followup", 0)
            drop_v = row.get("dropped", 0)
            ns_v = max(0, int(round(total_val)) - conv_v - foll_v - drop_v)
            ws_dash.write(cursor_row, 1, neutralize_cell(row["name"]), c_txt)
            ws_dash.write_number(cursor_row, 2, float(total_val), f_num)
            ws_dash.write_number(cursor_row, 3, float(conv_v), f_num)
            ws_dash.write_number(cursor_row, 4, float(foll_v), f_num)
            ws_dash.write_number(cursor_row, 5, float(drop_v), f_num)
            ws_dash.write_number(cursor_row, 6, float(ns_v), f_num)
            er = cursor_row + 1
            ws_dash.write_formula(cursor_row, 7, f"=IF(C{er}=0,0,F{er}/C{er})", f_pct)
            cursor_row += 1
        p_end = cursor_row - 1
        ws_dash.write(cursor_row, 1, "Total", f_total_txt)
        for ci in range(1, 6):
            cl = xl_col_to_name(1 + ci)
            ws_dash.write_formula(cursor_row, 1 + ci, f"=SUM({cl}{p_start + 1}:{cl}{p_end + 1})", f_total_num)
        ws_dash.write_formula(cursor_row, 7, f"=IF(C{cursor_row + 1}=0,0,F{cursor_row + 1}/C{cursor_row + 1})", f_total_pct)
        pipe_chart_meta = {"start_row": p_start, "end_row": p_end}
        cursor_row += 2

    # 3. Monthly Trend table (if dated)
    trend_chart_meta = None
    trends = analysis["trends"]
    if trends:
        ws_dash.merge_range(cursor_row, 1, cursor_row, 7, "Monthly Trend", f_section)
        cursor_row += 1
        t_headers = ["Month", "Records"]
        has_ta = any("amount" in r for r in trends)
        has_tp = any("profit" in r for r in trends)
        if has_ta:
            t_headers.append("Amount")
        if has_tp:
            t_headers.append("Profit")
        for ci, h in enumerate(t_headers):
            ws_dash.write(cursor_row, 1 + ci, h, f_head)
        cursor_row += 1
        t_start = cursor_row
        for ri, row in enumerate(trends):
            c_txt = f_txt_alt if ri % 2 == 1 else f_txt
            ws_dash.write(cursor_row, 1, row["period"], c_txt)
            ws_dash.write_number(cursor_row, 2, float(row["records"]), f_num)
            offset = 3
            if has_ta:
                ws_dash.write_number(cursor_row, offset, float(row.get("amount", 0)), f_inr)
                offset += 1
            if has_tp:
                ws_dash.write_number(cursor_row, offset, float(row.get("profit", 0)), f_inr)
            cursor_row += 1
        t_end = cursor_row - 1
        trend_chart_meta = {"start_row": t_start, "end_row": t_end, "headers": t_headers}
        cursor_row += 2

    # 4. Native Excel Charts
    chart_row = cursor_row + 1
    ws_dash.merge_range(chart_row - 1, 1, chart_row - 1, 7, "Visual Summary", f_section)
    dash_name = ws_dash.name

    if primary_chart_meta:
        s_r = primary_chart_meta["start_row"] + 1
        e_r = primary_chart_meta["end_row"] + 1
        hdrs = primary_chart_meta["headers"]
        c1 = wb.add_chart({"type": "column"})
        if "Converted" in hdrs:
            c1.add_series({"name": "Count", "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}", "values": f"='{dash_name}'!$C${s_r}:$C${e_r}", "fill": {"color": TEAL}})
            c1.add_series({"name": "Converted", "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}", "values": f"='{dash_name}'!$D${s_r}:$D${e_r}", "fill": {"color": EMERALD}})
            c1.set_title({"name": f"{analysis['primaryDimensionLabel']}: Count vs Converted", "name_font": {"size": 11, "color": DEEP_TEAL}})
        elif "Sales / Amount" in hdrs:
            ac = xl_col_to_name(1 + hdrs.index("Sales / Amount"))
            c1.add_series({"name": "Sales / Amount", "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}", "values": f"='{dash_name}'!${ac}${s_r}:${ac}${e_r}", "fill": {"color": TEAL}})
            if "Profit" in hdrs:
                pc = xl_col_to_name(1 + hdrs.index("Profit"))
                c1.add_series({"name": "Profit", "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}", "values": f"='{dash_name}'!${pc}${s_r}:${pc}${e_r}", "fill": {"color": EMERALD}})
            c1.set_title({"name": f"Performance by {analysis['primaryDimensionLabel']}", "name_font": {"size": 11, "color": DEEP_TEAL}})
        else:
            c1.add_series({"name": "Count", "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}", "values": f"='{dash_name}'!$C${s_r}:$C${e_r}", "fill": {"color": TEAL}})
            c1.set_title({"name": f"Records by {analysis['primaryDimensionLabel']}", "name_font": {"size": 11, "color": DEEP_TEAL}})
        c1.set_legend({"position": "bottom"})
        c1.set_size({"width": 490, "height": 290})
        ws_dash.insert_chart(chart_row, 1, c1)

    if pipe_chart_meta:
        s_r = pipe_chart_meta["start_row"] + 1
        e_r = pipe_chart_meta["end_row"] + 1
        c2 = wb.add_chart({"type": "bar", "subtype": "stacked"})
        for label, col_l, clr in (
            ("Converted", "D", "#16A34A"),
            ("In Follow-up", "E", "#F59E0B"),
            ("Dropped", "F", "#DC2626"),
            ("No Status", "G", SLATE_LINE),
        ):
            c2.add_series({
                "name": label,
                "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}",
                "values": f"='{dash_name}'!${col_l}${s_r}:${col_l}${e_r}",
                "fill": {"color": clr},
            })
        c2.set_title({"name": "Pipeline Status Breakdown", "name_font": {"size": 11, "color": DEEP_TEAL}})
        c2.set_y_axis({"reverse": True})
        c2.set_legend({"position": "bottom"})
        c2.set_size({"width": 490, "height": 290})
        ws_dash.insert_chart(chart_row, 5, c2)
        chart_row += 16
    elif trend_chart_meta and len(trends) >= 2:
        s_r = trend_chart_meta["start_row"] + 1
        e_r = trend_chart_meta["end_row"] + 1
        hdrs = trend_chart_meta["headers"]
        c2 = wb.add_chart({"type": "line"})
        if "Amount" in hdrs:
            ac = xl_col_to_name(1 + hdrs.index("Amount"))
            c2.add_series({"name": "Amount", "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}", "values": f"='{dash_name}'!${ac}${s_r}:${ac}${e_r}", "line": {"color": TEAL, "width": 2.25}})
        if "Profit" in hdrs:
            pc = xl_col_to_name(1 + hdrs.index("Profit"))
            c2.add_series({"name": "Profit", "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}", "values": f"='{dash_name}'!${pc}${s_r}:${pc}${e_r}", "line": {"color": EMERALD, "width": 2.25}})
        if not ("Amount" in hdrs or "Profit" in hdrs):
            c2.add_series({"name": "Records", "categories": f"='{dash_name}'!$B${s_r}:$B${e_r}", "values": f"='{dash_name}'!$C${s_r}:$C${e_r}", "line": {"color": TEAL, "width": 2.25}})
        c2.set_title({"name": "Monthly Trend", "name_font": {"size": 11, "color": DEEP_TEAL}})
        c2.set_legend({"position": "bottom"})
        c2.set_size({"width": 490, "height": 290})
        ws_dash.insert_chart(chart_row, 5, c2)
        chart_row += 16
    else:
        chart_row += 16

    # Footer notes on Dashboard
    notes = analysis["notes"]
    if notes:
        ws_dash.merge_range(chart_row, 1, chart_row, 7, "Methodology & Data Notes", f_section)
        for i, note in enumerate(notes):
            ws_dash.merge_range(chart_row + 1 + i, 1, chart_row + 1 + i, 7, f"• {note}", f(font_size=9, font_color=MUTED, text_wrap=True))

    ws_dash.set_landscape()
    ws_dash.set_paper(9)  # A4
    ws_dash.fit_to_pages(1, 0)
    ws_dash.freeze_panes(4, 0)
    ws_dash.activate()

    # ------------------------------------------------------------------
    # DATA CHECKS & RECONCILIATION SHEET
    # ------------------------------------------------------------------
    ws_checks.hide_gridlines(2)
    ws_checks.set_column("A:A", 40)
    ws_checks.set_column("B:B", 14)
    ws_checks.set_column("C:C", 16)
    ws_checks.set_column("D:D", 56)
    ws_checks.set_row(0, 30)
    ws_checks.merge_range("A1:D1", "DATA QUALITY & RECONCILIATION CHECKS", f_banner)
    ws_checks.merge_range("A2:D2", "Review warnings before sharing this MIS report externally.", f_sub)

    for ci, h in enumerate(["Check", "Status", "Value / Diff", "Details"]):
        ws_checks.write(3, ci, h, f_head_dark)
    for ri, chk in enumerate(analysis["checks"]):
        r = 4 + ri
        status = chk["status"]
        s_bg = GREEN_BG if status == "PASS" else (AMBER_BG if status == "REVIEW" else MINT_BG)
        ws_checks.write(r, 0, chk["check"], f_txt)
        ws_checks.write(r, 1, status, f(bold=True, align="center", border=1, border_color=BORDER, bg_color=s_bg))
        val = chk["value"]
        if isinstance(val, (int, float)):
            ws_checks.write_number(r, 2, float(val), f_num)
        else:
            ws_checks.write(r, 2, str(val), f_txt)
        ws_checks.write(r, 3, chk["note"], f(border=1, border_color=BORDER, text_wrap=True))
    ws_checks.set_landscape()
    ws_checks.set_paper(9)
    ws_checks.fit_to_pages(1, 0)

    # ------------------------------------------------------------------
    # ORGANIZED SOURCE DATA SHEETS (macro-free, formula-injection-safe)
    # ------------------------------------------------------------------
    for s_name, df in all_sheets.items():
        ws_src = wb.add_worksheet(safe_sheet_name(f"Source - {s_name}", used=used_names))
        ws_src.set_tab_color("#64748B")
        for ci, col in enumerate(df.columns):
            ws_src.write(0, ci, neutralize_cell(str(col)), f_head)
            ws_src.set_column(ci, ci, min(32, max(12, len(str(col)) + 4)))
        for ri, row in enumerate(df.itertuples(index=False, name=None), start=1):
            for ci, val in enumerate(row):
                if val is None or (isinstance(val, float) and pd.isna(val)):
                    ws_src.write_blank(ri, ci, None, f_txt)
                elif isinstance(val, (int, float)) and not isinstance(val, bool):
                    ws_src.write_number(ri, ci, float(val), f_txt)
                else:
                    ws_src.write_string(ri, ci, neutralize_cell(str(val)), f_txt)
        if len(df) > 0 and len(df.columns) > 0:
            ws_src.autofilter(0, 0, len(df), len(df.columns) - 1)
        ws_src.freeze_panes(1, 0)

    wb.close()
    return output_path
