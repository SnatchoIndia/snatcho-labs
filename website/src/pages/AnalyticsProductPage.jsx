import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  Lock,
  ShieldCheck,
  BarChart3,
  Download,
  Layers,
  AlertCircle,
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { PageFrame, Reveal } from '../components/motion/MotionPrimitives';
import { Section, Surface, Heading, Text, SpecLabel, Button, Badge } from '../components/ui';
import { MisGeneratorWidget } from '../components/mis/MisGeneratorWidget';
import './AnalyticsProductPage.css';

const ANALYTICS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MIS Tool by Snatcho Labs',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Free, anonymous self-service MIS Tool by Snatcho Labs. Upload an Excel or CSV spreadsheet to generate formatted macro-free MIS dashboards, reconciliation checks, and optional PDF summaries.',
  url: 'https://labs.snatchoindia.com/products/analytics',
  publisher: {
    '@type': 'Organization',
    name: 'Snatcho Labs',
    url: 'https://labs.snatchoindia.com',
  },
};

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Download the structured Excel template',
    description:
      'Start with the versioned workbook template (`analytics-final-v3.xlsx`) so columns, dates, and business verticals match the exact validation rules.',
  },
  {
    step: '02',
    title: 'Upload your workbook securely',
    description:
      'Submit a single `.xlsx` workbook (up to 30 MiB) anonymously with no sign-up required, or inside a signed-in company project workspace.',
  },
  {
    step: '03',
    title: 'Automated validation & processing',
    description:
      'A dedicated background worker validates workbook structure, checks for malformed or missing cells, runs strict calculations, and records data-quality notices.',
  },
  {
    step: '04',
    title: 'Explore reports & export summaries',
    description:
      'Inspect period-specific sales, profit, margins, vertical breakdowns, reconciliation checks, and monthly trends—then download CSV diagnostics or a PDF summary.',
  },
];

const INCLUDED_REPORTS = [
  {
    icon: BarChart3,
    title: 'Sales, Profit & Margin Overview',
    description:
      'Reported INR sales, profit, profit margin, and transaction counts with clear markers distinguishing zero, partial, and unavailable values.',
  },
  {
    icon: Layers,
    title: 'Vertical, Service & Staff Views',
    description:
      'Break down performance by business vertical, service category, staff member, and explicit customer/new-client rows where supplied in the workbook.',
  },
  {
    icon: ShieldCheck,
    title: 'Reconciliation & Data Quality',
    description:
      'Automated screening checks compare summary totals against detailed rows, flagging differences, column mappings, and period-level exceptions.',
  },
  {
    icon: Download,
    title: 'CSV & Executive PDF Exports',
    description:
      'Export reconciliation and data-quality CSVs (with formula-injection protection) alongside a browser-generated executive PDF summary for meetings.',
  },
];

const BEFORE_UPLOAD = [
  'Use the official `.xlsx` template version requested by the app (formulas are rejected to keep inputs unambiguous).',
  'Keep customer reporting periods distinct from acquisition dates where those columns appear.',
  'Confirm your workbook is under 30 MiB and does not contain password protection or corrupted archive sheets.',
  'Review any `Undated` rows or missing numeric cells flagged in Data intake after processing.',
];

const DATA_HANDLING_POINTS = [
  {
    title: 'Strict session & ownership isolation',
    description:
      'Anonymous runs are scoped to an HttpOnly session owner (24-hour default TTL). Signed-in company workspaces isolate profiles, logos, projects, and reports per account.',
  },
  {
    title: 'Hardened workbook intake',
    description:
      'Uploads are checked for `.xlsx` format, archive structure, ZIP entry/compression limits, and row/column ceilings before analytics code executes.',
  },
  {
    title: 'Separated application deployment',
    description:
      'The analytics engine runs on its own Django + PostgreSQL + background worker architecture—not inside this static company website or an embedded iframe.',
  },
  {
    title: 'Pre-release privacy notice',
    description:
      'Public launch, final product naming, retention purge automation, and production hosting controls are pending owner review. Do not upload live confidential data until public release.',
  },
];

export default function AnalyticsProductPage() {
  return (
    <Layout>
      <PageMeta
        title="MIS Tool | Free Excel & CSV MIS Dashboard Generator"
        description="Upload your spreadsheet (.xlsx or .csv) to inspect columns, preview KPIs & checks, and download a formatted macro-free Excel MIS workbook with optional PDF summary."
        path="/products/analytics"
        schema={ANALYTICS_SCHEMA}
      />

      <PageFrame>
        <Section surface="muted" spacing="default">
          <div className="ap-hero">
            <div className="ap-hero__meta">
              <SpecLabel tone="accent">Snatcho Labs · MIS Tool</SpecLabel>
              <Badge variant="emerald">Free &amp; Anonymous</Badge>
            </div>
            <Heading level={1} size="display">
              MIS Tool: turn spreadsheets into clean business reports.
            </Heading>
            <Text variant="lead">
              Built for founders, SMEs, and finance or operations teams who want clear monthly sales,
              profit, margin, lead-pipeline, and reconciliation reporting—without building fragile
              pivot tables or guessing whether missing cells broke a total.
            </Text>
            <div className="ap-hero__actions">
              <Button
                as="a"
                href="#mis-generator"
                variant="emerald"
                size="lg"
                rightIcon={<ArrowRight size={16} />}
              >
                Generate Your MIS
              </Button>
              <Button as={Link} to="/contact?track=erp-crm-integrations" variant="secondary" size="lg">
                Request Custom Automation
              </Button>
            </div>
            <p className="ap-status-note">
              <AlertCircle size={15} aria-hidden="true" />
              <span>
                Free, anonymous, macro-free Excel (.xlsx) &amp; optional PDF export. No signup, no
                Google OAuth, no API key required. Uploaded files auto-delete after 30 minutes.
              </span>
            </p>
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="ap-section-head">
            <SpecLabel tone="accent">MIS Tool</SpecLabel>
            <Heading level={2}>Upload Your Spreadsheet and build your MIS report.</Heading>
            <Text variant="body">
              Inspect sheets, confirm detected column meanings, preview KPIs &amp; reconciliation
              checks, then download a formatted macro-free Excel dashboard.
            </Text>
          </div>
          <MisGeneratorWidget />
        </Section>

        <Section surface="paper" spacing="default">
          <div className="ap-section-head">
            <SpecLabel tone="accent">How It Works</SpecLabel>
            <Heading level={2}>From spreadsheet upload to executive review in four steps.</Heading>
            <Text variant="body">
              Every calculation runs through a validated server-side pipeline with explicit
              missing-value handling and source traceability.
            </Text>
          </div>

          <div className="ap-steps">
            {WORKFLOW_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <Surface variant="outlined" padding="lg" className="ap-step-card">
                  <SpecLabel tone="accent">{item.step}</SpecLabel>
                  <Heading level={3} size="h4">
                    {item.title}
                  </Heading>
                  <Text variant="body">{item.description}</Text>
                </Surface>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section surface="muted" spacing="default">
          <div className="ap-section-head">
            <SpecLabel tone="accent">What Reports You Get</SpecLabel>
            <Heading level={2}>Clear answers first. Audit trail right behind them.</Heading>
          </div>

          <div className="ap-grid-2">
            {INCLUDED_REPORTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <Surface variant="paper" padding="lg" className="ap-feature-card">
                    <div className="ap-feature-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <Heading level={3} size="h4">
                      {item.title}
                    </Heading>
                    <Text variant="body">{item.description}</Text>
                  </Surface>
                </Reveal>
              );
            })}
          </div>
        </Section>

        <Section surface="paper" spacing="default">
          <div className="ap-split">
            <Surface variant="tinted" padding="lg" className="ap-checklist">
              <div className="ap-checklist__head">
                <FileSpreadsheet size={18} aria-hidden="true" />
                <SpecLabel tone="accent">Before You Upload</SpecLabel>
              </div>
              <Heading level={2} size="h3">
                What you need ready.
              </Heading>
              <ul>
                {BEFORE_UPLOAD.map((point) => (
                  <li key={point}>
                    <Check size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Surface>

            <Surface variant="outlined" padding="lg" className="ap-security">
              <div className="ap-checklist__head">
                <Lock size={18} aria-hidden="true" />
                <SpecLabel tone="accent">Data Handling &amp; Security</SpecLabel>
              </div>
              <Heading level={2} size="h3">
                Built around confidential financial workbooks.
              </Heading>
              <div className="ap-security__list">
                {DATA_HANDLING_POINTS.map((item) => (
                  <div key={item.title} className="ap-security__item">
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </Surface>
          </div>
        </Section>

        <Section surface="muted" spacing="default">
          <div className="ap-section-head">
            <SpecLabel tone="accent">Frequently Asked Questions</SpecLabel>
            <Heading level={2}>Common questions about MIS reporting &amp; privacy.</Heading>
          </div>
          <div className="ap-grid-2">
            <Surface variant="paper" padding="lg" className="ap-feature-card">
              <Heading level={3} size="h4">What is an MIS report?</Heading>
              <Text variant="body">
                A Management Information System (MIS) report summarizes operational spreadsheets—such
                as sales, expenses, profit, inventory, or CRM leads—into clear KPIs, breakdowns,
                trends, and reconciliation checks for management review.
              </Text>
            </Surface>
            <Surface variant="paper" padding="lg" className="ap-feature-card">
              <Heading level={3} size="h4">Is this MIS Tool free and anonymous?</Heading>
              <Text variant="body">
                Yes. No signup, Google OAuth, email, payment, or API key is required. You can
                upload, map columns, preview checks, and download reports immediately.
              </Text>
            </Surface>
            <Surface variant="paper" padding="lg" className="ap-feature-card">
              <Heading level={3} size="h4">What happens to my uploaded spreadsheet?</Heading>
              <Text variant="body">
                Uploaded files are processed in isolated temporary storage without executing macros
                and automatically deleted after 30 minutes—or immediately when you click Delete
                Files &amp; Start Another.
              </Text>
            </Surface>
            <Surface variant="paper" padding="lg" className="ap-feature-card">
              <Heading level={3} size="h4">Can I upload multi-sheet Excel workbooks?</Heading>
              <Text variant="body">
                Yes. Macro-free .xlsx workbooks (up to 15 MB) with multiple tabs and .csv files are
                supported. After inspection, choose the worksheet to analyze and confirm any
                ambiguous columns.
              </Text>
            </Surface>
          </div>
        </Section>

        <Section surface="deep-teal" spacing="default">
          <div className="ap-cta" data-surface="dark">
            <SpecLabel tone="accent">Interested in Early Access?</SpecLabel>
            <Heading level={2}>
              Talk to Snatcho Labs about your reporting workflow.
            </Heading>
            <Text variant="lead">
              Whether you want to evaluate this analytics tool when staging opens or need a custom
              internal dashboard built around your existing ERP, Tally, or spreadsheet data, we are
              happy to walk through your requirements.
            </Text>
            <div className="ap-cta__actions">
              <Button
                as={Link}
                to="/contact?track=erp-crm-integrations"
                variant="emerald"
                size="lg"
                rightIcon={<ArrowRight size={16} />}
              >
                Book a Free 20-Min Call
              </Button>
              <Button as={Link} to="/services#enterprise-systems" variant="secondary" size="lg">
                Explore Custom Systems
              </Button>
            </div>
          </div>
        </Section>
      </PageFrame>
    </Layout>
  );
}
