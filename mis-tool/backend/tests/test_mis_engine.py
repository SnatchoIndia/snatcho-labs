"""End-to-end tests for the Snatcho Labs MIS Generator engine & FastAPI service."""
from __future__ import annotations

import io
import os
import time
import zipfile
from pathlib import Path

import openpyxl
import pandas as pd
import pytest
from fastapi.testclient import TestClient

from app.analyzer import analyze_sheet
from app.excel_builder import build_excel_mis
from app.main import TMP_ROOT, app
from app.pdf_builder import build_pdf_summary
from app.profiler import profile_sheets, read_workbook_sheets
from app.security import cleanup_expired_sessions, neutralize_cell, validate_upload_bytes

client = TestClient(app)


def _make_leads_xlsx_bytes() -> bytes:
    """Representative workbook modeled after Lead_Dashboard_Macro.bas."""
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Lead Summary"
    ws.append(["Lead Source", "Enquiries", "Converted", "In Follow-up", "Dropped", "Profit", "Billing Pending", "Date"])
    ws.append(["JustDial", 40, 8, 12, 18, 120000, 15000, "2026-12-02"])
    ws.append(["Google Lead", 35, 10, 10, 15, 185000, 0, "2026-12-05"])
    ws.append(["Landing Page (Ads)", 25, 5, 8, 10, 95000, 22000, "2026-12-09"])
    ws.append(["Total", 100, 23, 30, 43, 400000, 37000, ""])

    ws2 = wb.create_sheet("Notes")
    ws2.append(["Category", "Count"])
    ws2.append(["Visa", 18])
    ws2.append(["Flight Ticket", 12])

    buf = io.BytesIO()
    wb.save(buf)
    return buf.getvalue()


def _make_sales_csv_bytes() -> bytes:
    return (
        "Date,Category,Sales,Cost,Client,Status\n"
        "2026-10-05,Websites,50000,20000,Acme Co,Won\n"
        "2026-10-18,Automation,40000,15000,Beta Ltd,Won\n"
        "2026-11-11,Websites,60000,25000,Gamma LLC,Won\n"
        "2026-11-11,Websites,60000,25000,Gamma LLC,Won\n"
        "2026-11-22,Advisory,-5000,0,Delta Corp,Cancelled\n"
    ).encode("utf-8")


def test_leads_end_to_end_journey(tmp_path: Path):
    xlsx_bytes = _make_leads_xlsx_bytes()
    r_insp = client.post(
        "/api/inspect",
        files={"file": ("leads_dec.xlsx", xlsx_bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")},
    )
    assert r_insp.status_code == 200, r_insp.text
    data = r_insp.json()
    assert len(data["sheets"]) == 2
    lead_sheet = data["sheets"][0]
    assert lead_sheet["datasetFamily"] == "leads_crm"
    sid = data["sessionId"]

    r_gen = client.post(
        "/api/generate",
        json={
            "sessionId": sid,
            "sheetName": lead_sheet["sheetName"],
            "mappings": lead_sheet["mappings"],
            "title": "December Lead Performance MIS",
        },
    )
    assert r_gen.status_code == 200, r_gen.text
    report = r_gen.json()["report"]
    # Total row must be excluded from double counting
    assert report["rowCount"] == 3
    assert report["totals"]["profit"] == 400000.0
    assert report["totals"]["pending"] == 37000.0
    assert report["statusCounts"]["Converted"] == 23
    assert report["statusCounts"]["In Follow-up"] == 30
    assert report["statusCounts"]["Dropped"] == 43
    assert report["statusCounts"]["No Status"] == 4  # 100 - (23+30+43)

    # Download & verify macro-free .xlsx integrity
    r_xl = client.get(f"/api/download/{sid}/excel")
    assert r_xl.status_code == 200
    assert r_xl.content.startswith(b"PK")
    with zipfile.ZipFile(io.BytesIO(r_xl.content)) as zf:
        assert not any("vbaproject" in n.lower() for n in zf.namelist())
    wb_out = openpyxl.load_workbook(io.BytesIO(r_xl.content), data_only=False)
    assert "Dashboard" in wb_out.sheetnames
    assert "Data Checks" in wb_out.sheetnames
    assert any(n.startswith("Source -") for n in wb_out.sheetnames)
    wb_out.close()

    # Download & verify PDF
    r_pdf = client.get(f"/api/download/{sid}/pdf")
    assert r_pdf.status_code == 200
    assert r_pdf.content.startswith(b"%PDF-")
    assert len(r_pdf.content) > 1500

    # Immediate user deletion
    r_del = client.delete(f"/api/session/{sid}")
    assert r_del.status_code == 200
    assert client.get(f"/api/download/{sid}/excel").status_code == 404


def test_sales_csv_derived_profit_duplicates_and_negatives():
    r_insp = client.post(
        "/api/inspect",
        files={"file": ("sales.csv", _make_sales_csv_bytes(), "text/csv")},
    )
    assert r_insp.status_code == 200
    sheet = r_insp.json()["sheets"][0]
    sid = r_insp.json()["sessionId"]
    assert sheet["datasetFamily"] in ("finance_profit", "sales_revenue")

    r_gen = client.post(
        "/api/generate",
        json={"sessionId": sid, "sheetName": sheet["sheetName"], "mappings": sheet["mappings"]},
    )
    assert r_gen.status_code == 200
    report = r_gen.json()["report"]
    # 50k+40k+60k+60k-5k = 205,000; cost = 85,000; derived profit = 120,000
    assert report["totals"]["amount"] == 205000.0
    assert report["totals"]["cost"] == 85000.0
    assert report["totals"]["profit"] == 120000.0
    check_names = [c["check"] for c in report["checks"]]
    assert any("Duplicate" in n for n in check_names)
    assert any("Negative" in n for n in check_names)
    assert len(report["trends"]) == 2
    client.delete(f"/api/session/{sid}")


def test_security_rejections_and_formula_neutralization():
    assert neutralize_cell("=CMD|' /C calc'!A0").startswith("'=")
    assert neutralize_cell("@SUM(A1:A2)").startswith("'@")
    assert neutralize_cell("Normal text") == "Normal text"

    with pytest.raises(ValueError, match="Unsupported"):
        validate_upload_bytes("malware.xlsm", b"PK\x03\x04")
    with pytest.raises(ValueError, match="empty"):
        validate_upload_bytes("empty.csv", b"")

    # Reject fake xlsx containing vbaProject.bin
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as zf:
        zf.writestr("xl/workbook.xml", "<workbook/>")
        zf.writestr("xl/vbaProject.bin", b"macro")
    with pytest.raises(ValueError, match="Macro"):
        validate_upload_bytes("sneaky.xlsx", buf.getvalue())

    # Invalid session traversal
    assert client.get("/api/download/../../etc/passwd/excel").status_code in (400, 404)


def test_ttl_cleanup_removes_expired_session(tmp_path: Path):
    old_dir = tmp_path / ("a" * 32)
    old_dir.mkdir()
    old_time = time.time() - 3600
    os.utime(old_dir, (old_time, old_time))
    fresh_dir = tmp_path / ("b" * 32)
    fresh_dir.mkdir()

    removed = cleanup_expired_sessions(tmp_path, ttl_seconds=1800)
    assert removed == 1
    assert not old_dir.exists()
    assert fresh_dir.exists()
