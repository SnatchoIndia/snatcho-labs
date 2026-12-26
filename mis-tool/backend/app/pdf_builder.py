"""Optional branded Executive PDF Summary generator using ReportLab."""
from __future__ import annotations

from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

DEEP_TEAL = colors.HexColor("#071717")
TEAL = colors.HexColor("#0F766E")
EMERALD = colors.HexColor("#00D99F")
SOFT_BG = colors.HexColor("#F6F8F7")
BORDER = colors.HexColor("#D1DBD7")
MUTED = colors.HexColor("#5E6E68")


def _fmt_kpi(value: Any, fmt: str) -> str:
    if value is None:
        return "Unavailable"
    if fmt == "inr":
        return f"INR {float(value):,.0f}"
    if fmt == "percent":
        return f"{float(value):.1f}%"
    return f"{float(value):,.0f}"


def _draw_header_footer(canvas, doc, title: str, subtitle: str):
    width, height = A4
    canvas.saveState()
    # Top banner on page 1
    if doc.page == 1:
        canvas.setFillColor(DEEP_TEAL)
        canvas.rect(0, height - 86, width, 86, fill=1, stroke=0)
        canvas.setFillColor(EMERALD)
        canvas.rect(0, height - 89, width, 3, fill=1, stroke=0)
        canvas.setFillColor(EMERALD)
        canvas.setFont("Helvetica-Bold", 8.5)
        canvas.drawString(40, height - 28, "SNATCHO LABS  |  EXECUTIVE MIS SUMMARY")
        canvas.setFillColor(colors.white)
        canvas.setFont("Helvetica-Bold", 17)
        canvas.drawString(40, height - 52, title[:62])
        canvas.setFillColor(colors.HexColor("#C8E0D9"))
        canvas.setFont("Helvetica", 9)
        canvas.drawString(40, height - 71, subtitle[:105])
    # Footer every page
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(MUTED)
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    canvas.drawString(40, 24, f"Snatcho Labs MIS Generator  •  Generated {stamp}  •  Confidential business data")
    canvas.drawRightString(width - 40, 24, f"Page {doc.page}")
    canvas.restoreState()


def build_pdf_summary(output_path: Path, analysis: dict[str, Any]) -> Path:
    subtitle_parts = [f"Dataset: {analysis['datasetFamilyLabel']}", f"Sheet: {analysis['sheetName']}", f"Rows: {analysis['rowCount']:,}"]
    if analysis.get("dateRange"):
        subtitle_parts.append(f"Period: {analysis['dateRange']['min']} to {analysis['dateRange']['max']}")
    subtitle = "  |  ".join(subtitle_parts)

    doc = SimpleDocTemplate(
        str(output_path),
        pagesize=A4,
        leftMargin=40,
        rightMargin=40,
        topMargin=108,
        bottomMargin=44,
        title=analysis["title"],
    )

    styles = getSampleStyleSheet()
    h2 = ParagraphStyle("SLH2", parent=styles["Heading2"], fontName="Helvetica-Bold", fontSize=12, textColor=DEEP_TEAL, spaceBefore=14, spaceAfter=6)
    body = ParagraphStyle("SLBody", parent=styles["BodyText"], fontName="Helvetica", fontSize=9, textColor=MUTED, leading=13)

    story = []

    # 1. KPI Summary Grid
    story.append(Paragraph("1. Executive KPIs", h2))
    kpi_rows = [["Metric", "Reported Value"]] + [[k["label"], _fmt_kpi(k["value"], k["format"])] for k in analysis["kpis"]]
    t_kpi = Table(kpi_rows, colWidths=[300, 215])
    t_kpi.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), DEEP_TEAL),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 9),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SOFT_BG]),
                ("GRID", (0, 0), (-1, -1), 0.5, BORDER),
                ("PADDING", (0, 0), (-1, -1), 6),
                ("ALIGN", (1, 1), (1, -1), "RIGHT"),
            ]
        )
    )
    story.append(t_kpi)

    # 2. Primary Breakdown Table
    primary = analysis["primaryBreakdown"]
    if primary:
        story.append(Spacer(1, 10))
        story.append(Paragraph(f"2. Breakdown by {analysis['primaryDimensionLabel']}", h2))
        has_amt = any("amount" in r for r in primary)
        has_prof = any("profit" in r for r in primary)
        has_conv = any("converted" in r for r in primary)
        headers = [analysis["primaryDimensionLabel"], "Count"]
        if has_conv:
            headers += ["Converted", "Conv %"]
        if has_amt:
            headers.append("Amount")
        if has_prof:
            headers.append("Profit")

        rows = [headers]
        for r in primary[:15]:
            line = [r["name"][:34], f"{r.get('qty', r['records']):,.0f}"]
            if has_conv:
                line.append(f"{r.get('converted', 0):,}")
                line.append(f"{r.get('conversionPct', 0):.1f}%")
            if has_amt:
                line.append(f"INR {r.get('amount', 0):,.0f}")
            if has_prof:
                line.append(f"INR {r.get('profit', 0):,.0f}")
            rows.append(line)

        t_bd = Table(rows, repeatRows=1)
        t_bd.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), TEAL),
                    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                    ("FONTSIZE", (0, 0), (-1, -1), 8),
                    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SOFT_BG]),
                    ("GRID", (0, 0), (-1, -1), 0.5, BORDER),
                    ("PADDING", (0, 0), (-1, -1), 5),
                    ("ALIGN", (1, 1), (-1, -1), "RIGHT"),
                ]
            )
        )
        story.append(t_bd)

    # 3. Data Quality & Reconciliation
    story.append(Spacer(1, 10))
    story.append(Paragraph("3. Data Quality & Reconciliation Checks", h2))
    c_rows = [["Check", "Status", "Value", "Note"]] + [
        [c["check"][:38], c["status"], str(c["value"]), c["note"][:68]] for c in analysis["checks"][:14]
    ]
    t_chk = Table(c_rows, colWidths=[150, 55, 60, 250], repeatRows=1)
    t_chk.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), DEEP_TEAL),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 7.8),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SOFT_BG]),
                ("GRID", (0, 0), (-1, -1), 0.5, BORDER),
                ("PADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    story.append(t_chk)

    if analysis["notes"]:
        story.append(Spacer(1, 10))
        story.append(Paragraph("Notes & Limitations", h2))
        for note in analysis["notes"]:
            story.append(Paragraph(f"• {note}", body))

    doc.build(
        story,
        onFirstPage=lambda c, d: _draw_header_footer(c, d, analysis["title"], subtitle),
        onLaterPages=lambda c, d: _draw_header_footer(c, d, analysis["title"], subtitle),
    )
    return output_path
