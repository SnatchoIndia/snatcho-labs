import { useState, useRef } from 'react';
import {
  Upload,
  FileSpreadsheet,
  ArrowRight,
  Download,
  FileText,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Loader2,
  Trash2,
} from 'lucide-react';
import { Button, Surface, SpecLabel, Badge, Heading, Text } from '../ui';
import { trackMisInteraction } from '../../lib/analytics';
import './MisGeneratorWidget.css';

const API_BASE = (import.meta.env.VITE_MIS_API_BASE_URL || 'http://127.0.0.1:8010').replace(/\/$/, '');

function formatKpiValue(value, format) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return 'Unavailable';
  const n = Number(value);
  if (format === 'inr') {
    return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n)}`;
  }
  if (format === 'percent') {
    return `${n.toFixed(1)}%`;
  }
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);
}

export function MisGeneratorWidget() {
  const fileInputRef = useRef(null);
  const [step, setStep] = useState('upload'); // upload | map | result
  const [dragActive, setDragActive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Inspect state
  const [sessionId, setSessionId] = useState('');
  const [filename, setFilename] = useState('');
  const [retentionMinutes, setRetentionMinutes] = useState(30);
  const [roleOptions, setRoleOptions] = useState([]);
  const [sheets, setSheets] = useState([]);
  const [selectedSheetName, setSelectedSheetName] = useState('');
  const [mappings, setMappings] = useState({});
  const [reportTitle, setReportTitle] = useState('');

  // Result state
  const [report, setReport] = useState(null);
  const [downloads, setDownloads] = useState(null);

  const selectedSheet = sheets.find((s) => s.sheetName === selectedSheetName) || sheets[0];

  async function inspectFile(file) {
    if (!file) return;
    setError('');
    setBusy(true);
    trackMisInteraction('upload_initiated', { file_type: file.name.toLowerCase().endsWith('.csv') ? 'csv' : 'xlsx' });
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch(`${API_BASE}/api/inspect`, {
        method: 'POST',
        body: form,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail || data.error || 'Could not inspect this file.');
      }
      setSessionId(data.sessionId);
      setFilename(data.filename);
      setRetentionMinutes(data.retentionMinutes || 30);
      setRoleOptions(data.roleOptions || []);
      setSheets(data.sheets || []);
      const first = (data.sheets || [])[0];
      if (first) {
        setSelectedSheetName(first.sheetName);
        setMappings({ ...first.mappings });
        setReportTitle(`${first.datasetFamilyLabel} MIS Report`);
      }
      trackMisInteraction('inspect_completed', { sheet_count: (data.sheets || []).length });
      setStep('map');
    } catch (err) {
      if (err instanceof TypeError) {
        setError(
          `The MIS processing service is not reachable at ${API_BASE}. Please start the local Python API or configure VITE_MIS_API_BASE_URL.`
        );
      } else {
        setError(err.message || 'Upload failed.');
      }
    } finally {
      setBusy(false);
    }
  }

  function handleSheetChange(nextName) {
    setSelectedSheetName(nextName);
    const found = sheets.find((s) => s.sheetName === nextName);
    if (found) {
      setMappings({ ...found.mappings });
      setReportTitle(`${found.datasetFamilyLabel} MIS Report`);
    }
  }

  async function handleGenerate() {
    if (!sessionId || !selectedSheetName) return;
    setError('');
    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          sheetName: selectedSheetName,
          mappings,
          title: reportTitle.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail || data.error || 'Could not generate MIS report.');
      }
      setReport(data.report);
      setDownloads(data.downloads);
      trackMisInteraction('generate_completed', { dataset_family: data.report?.datasetFamily || 'general_tabular' });
      setStep('result');
    } catch (err) {
      setError(err.message || 'Generation failed.');
    } finally {
      setBusy(false);
    }
  }

  async function handleReset(deleteServerFiles = true) {
    if (deleteServerFiles && sessionId) {
      fetch(`${API_BASE}/api/session/${sessionId}`, { method: 'DELETE' }).catch(() => {});
    }
    setStep('upload');
    setSessionId('');
    setFilename('');
    setSheets([]);
    setSelectedSheetName('');
    setMappings({});
    setReportTitle('');
    setReport(null);
    setDownloads(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function onDrop(e) {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) inspectFile(file);
  }

  return (
    <div className="mis-widget" id="mis-generator" data-clarity-mask="true">
      <div className="mis-steps-bar" aria-label="MIS generation progress" aria-live="polite">
        {[
          { id: 'upload', label: '1. Upload file' },
          { id: 'map', label: '2. Confirm columns' },
          { id: 'result', label: '3. Preview & download' },
        ].map((item) => {
          const active = step === item.id;
          const done =
            (item.id === 'upload' && (step === 'map' || step === 'result')) ||
            (item.id === 'map' && step === 'result');
          return (
            <div
              key={item.id}
              className={`mis-step-pill ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}`}
            >
              {done && <CheckCircle2 size={14} aria-hidden="true" />}
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>

      {error && (
        <div className="mis-error" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {step === 'upload' && (
        <Surface variant="paper" padding="lg" className="mis-card">
          <div
            className={`mis-dropzone ${dragActive ? 'is-drag' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={onDrop}
            role="button"
            tabIndex={0}
            aria-label="Upload an Excel (.xlsx) or CSV (.csv) file"
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.csv"
              className="mis-file-input"
              onChange={(e) => inspectFile(e.target.files?.[0])}
            />
            <div className="mis-dropzone__icon" aria-hidden="true">
              {busy ? <Loader2 size={28} className="mis-spin" /> : <Upload size={28} />}
            </div>
            <Heading level={3} size="h4">
              {busy ? 'Inspecting your workbook…' : 'Drop your Excel or CSV file here'}
            </Heading>
            <Text variant="body">
              Supports macro-free <strong>.xlsx</strong> (multi-sheet) and <strong>.csv</strong> up to{' '}
              <strong>15 MB</strong>. No login, email, or API key required.
            </Text>
            <Button
              type="button"
              variant="emerald"
              size="md"
              disabled={busy}
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
            >
              {busy ? 'Analyzing…' : 'Upload Your Spreadsheet'}
            </Button>
          </div>
          <div className="mis-privacy-row">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>
              Files are processed privately in temporary storage and automatically deleted after{' '}
              <strong>{retentionMinutes} minutes</strong>. Macros are never executed.
            </span>
          </div>
        </Surface>
      )}

      {step === 'map' && selectedSheet && (
        <Surface variant="paper" padding="lg" className="mis-card">
          <div className="mis-map-head">
            <div>
              <div className="mis-file-badge">
                <FileSpreadsheet size={15} aria-hidden="true" />
                <span>{filename}</span>
                <Badge variant="emerald">{selectedSheet.datasetFamilyLabel}</Badge>
              </div>
              <Heading level={3} size="h3">
                Review &amp; confirm column mappings
              </Heading>
              <Text variant="body">
                {selectedSheet.rowCount.toLocaleString('en-IN')} rows · {selectedSheet.columnCount}{' '}
                columns
                {selectedSheet.duplicateRows > 0
                  ? ` · ${selectedSheet.duplicateRows} duplicate row(s) detected`
                  : ''}
                {selectedSheet.dateRange
                  ? ` · ${selectedSheet.dateRange.min} to ${selectedSheet.dateRange.max}`
                  : ''}
              </Text>
            </div>
            <Button type="button" variant="secondary" size="sm" onClick={() => handleReset(true)}>
              <RotateCcw size={14} aria-hidden="true" /> Change File
            </Button>
          </div>

          <div className="mis-controls-grid">
            {sheets.length > 1 && (
              <label className="mis-field">
                <span>Worksheet to analyze</span>
                <select
                  value={selectedSheetName}
                  onChange={(e) => handleSheetChange(e.target.value)}
                >
                  {sheets.map((s) => (
                    <option key={s.sheetName} value={s.sheetName}>
                      {s.sheetName} ({s.rowCount} rows)
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="mis-field">
              <span>Report title</span>
              <input
                type="text"
                maxLength={90}
                value={reportTitle}
                onChange={(e) => setReportTitle(e.target.value)}
                placeholder="e.g. December Lead Performance MIS"
              />
            </label>
          </div>

          <div className="mis-table-wrap">
            <table className="mis-map-table">
              <thead>
                <tr>
                  <th>Column header</th>
                  <th>Type</th>
                  <th>Sample values</th>
                  <th>Blank %</th>
                  <th>Role in MIS report</th>
                </tr>
              </thead>
              <tbody>
                {selectedSheet.columns.map((col) => (
                  <tr key={col.name}>
                    <td>
                      <strong>{col.name}</strong>
                    </td>
                    <td>
                      <Badge variant="neutral">{col.dtype}</Badge>
                    </td>
                    <td className="mis-samples">
                      {col.samples.length ? col.samples.join(', ') : '—'}
                    </td>
                    <td>{col.missingPct}%</td>
                    <td>
                      <select
                        aria-label={`Mapping for column ${col.name}`}
                        value={mappings[col.name] || 'ignore'}
                        onChange={(e) =>
                          setMappings((prev) => ({ ...prev, [col.name]: e.target.value }))
                        }
                      >
                        {roleOptions.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mis-actions-bar">
            <Button
              type="button"
              variant="emerald"
              size="lg"
              disabled={busy}
              rightIcon={busy ? <Loader2 size={16} className="mis-spin" /> : <ArrowRight size={16} />}
              onClick={handleGenerate}
            >
              {busy ? 'Generating Excel & PDF…' : 'Generate Your MIS'}
            </Button>
          </div>
        </Surface>
      )}

      {step === 'result' && report && downloads && (
        <Surface variant="paper" padding="lg" className="mis-card">
          <div className="mis-result-head">
            <div>
              <SpecLabel tone="accent">{report.datasetFamilyLabel}</SpecLabel>
              <Heading level={3} size="h2">
                {report.title}
              </Heading>
              <Text variant="body">
                {report.rowCount.toLocaleString('en-IN')} rows analyzed from{' '}
                <strong>{report.sheetName}</strong>
                {report.dateRange ? ` · ${report.dateRange.min} to ${report.dateRange.max}` : ''}
              </Text>
            </div>
            <div className="mis-download-actions">
              <Button
                as="a"
                href={`${API_BASE}${downloads.excel}`}
                variant="emerald"
                size="md"
                rightIcon={<Download size={16} />}
              >
                Download Excel (.xlsx)
              </Button>
              <Button
                as="a"
                href={`${API_BASE}${downloads.pdf}`}
                variant="secondary"
                size="md"
                rightIcon={<FileText size={16} />}
              >
                Optional PDF Summary
              </Button>
            </div>
          </div>

          <div className="mis-kpi-grid">
            {report.kpis.map((kpi) => (
              <div key={kpi.label} className={`mis-kpi mis-kpi--${kpi.tone || 'teal'}`}>
                <span>{kpi.label}</span>
                <strong>{formatKpiValue(kpi.value, kpi.format)}</strong>
              </div>
            ))}
          </div>

          {report.primaryBreakdown?.length > 0 && (
            <div className="mis-block">
              <Heading level={4} size="h4">
                Breakdown by {report.primaryDimensionLabel}
              </Heading>
              <div className="mis-table-wrap">
                <table className="mis-map-table">
                  <thead>
                    <tr>
                      <th>{report.primaryDimensionLabel}</th>
                      <th>Count</th>
                      {report.primaryBreakdown.some((r) => 'converted' in r) && (
                        <>
                          <th>Converted</th>
                          <th>Conv %</th>
                        </>
                      )}
                      {report.primaryBreakdown.some((r) => 'amount' in r) && <th>Amount</th>}
                      {report.primaryBreakdown.some((r) => 'profit' in r) && <th>Profit</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {report.primaryBreakdown.slice(0, 10).map((row) => (
                      <tr key={row.name}>
                        <td>
                          <strong>{row.name}</strong>
                        </td>
                        <td>{Number(row.qty ?? row.records).toLocaleString('en-IN')}</td>
                        {report.primaryBreakdown.some((r) => 'converted' in r) && (
                          <>
                            <td>{row.converted ?? 0}</td>
                            <td>{row.conversionPct ?? 0}%</td>
                          </>
                        )}
                        {report.primaryBreakdown.some((r) => 'amount' in r) && (
                          <td>{formatKpiValue(row.amount, 'inr')}</td>
                        )}
                        {report.primaryBreakdown.some((r) => 'profit' in r) && (
                          <td>{formatKpiValue(row.profit, 'inr')}</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {report.checks?.length > 0 && (
            <div className="mis-block">
              <Heading level={4} size="h4">
                Data Quality &amp; Reconciliation Checks
              </Heading>
              <div className="mis-checks-list">
                {report.checks.slice(0, 8).map((c) => (
                  <div key={c.check} className={`mis-check-item is-${c.status.toLowerCase()}`}>
                    <Badge variant={c.status === 'PASS' ? 'emerald' : 'neutral'}>{c.status}</Badge>
                    <div>
                      <strong>{c.check}</strong>
                      <p>{c.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mis-result-footer">
            <Button type="button" variant="secondary" size="sm" onClick={() => setStep('map')}>
              Adjust Mappings
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              rightIcon={<Trash2 size={14} />}
              onClick={() => handleReset(true)}
            >
              Delete Files &amp; Start Another
            </Button>
          </div>
        </Surface>
      )}
    </div>
  );
}
