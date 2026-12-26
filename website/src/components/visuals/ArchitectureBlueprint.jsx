import { useState } from 'react';
import { Layers, Server, Database, Cpu } from 'lucide-react';
import { SpecLabel } from '../ui';
import './ArchitectureBlueprint.css';

const LAYERS = [
  {
    id: 'edge',
    code: 'LAYER_01',
    label: 'Edge & Web Interface',
    icon: Layers,
    summary: 'Accessible, fast-loading client interfaces fronted by CDN caching and edge security.',
    specs: [
      'Modular React & semantic HTML architectures',
      'Edge TLS, CSP, rate limiting & bot defense',
      'Responsive UI tokens across mobile and desktop',
    ],
  },
  {
    id: 'core',
    code: 'LAYER_02',
    label: 'Application & API Core',
    icon: Server,
    summary: 'Stateless APIs and serverless endpoints enforcing strict validation and business rules.',
    specs: [
      'Server-side schema validation & auth boundaries',
      'Clean REST/webhook contracts with safe error handling',
      'Server-only secrets & environment isolation',
    ],
  },
  {
    id: 'data',
    code: 'LAYER_03',
    label: 'Data & Enterprise Systems',
    icon: Database,
    summary: 'Relational data stores, ERP/CRM modules, and reliable third-party integrations.',
    specs: [
      'Normalized schemas & least-privilege access',
      'Payment, accounting & operational ledger sync',
      'Idempotent retries & audit-ready logging',
    ],
  },
  {
    id: 'ai',
    code: 'LAYER_04',
    label: 'AI & Workflow Automation',
    icon: Cpu,
    summary: 'Deterministic orchestration paired with bounded AI capabilities and human review.',
    specs: [
      'Structured extraction & knowledge assistants',
      'WhatsApp, email & webhook operational triggers',
      'Fallback rules & predictable cost governance',
    ],
  },
];

export function ArchitectureBlueprint({ compact = false }) {
  const [activeId, setActiveId] = useState('edge');
  const activeLayer = LAYERS.find((layer) => layer.id === activeId) || LAYERS[0];

  return (
    <div
      className={`sl-blueprint ${compact ? 'sl-blueprint--compact' : ''}`}
      data-surface="dark"
    >
      <div className="sl-blueprint__top">
        <div className="sl-blueprint__title-group">
          <SpecLabel tone="accent">SYSTEM_TOPOLOGY // INTERACTIVE</SpecLabel>
          <p className="sl-blueprint__subtitle">
            Inspect how Snatcho Labs structures end-to-end digital systems
          </p>
        </div>
        <span className="sl-blueprint__pill" aria-hidden="true">
          4-Tier Architecture
        </span>
      </div>

      {/* Connected Geometric Topology */}
      <div className="sl-blueprint__nodes" role="tablist" aria-label="System architecture layers">
        {LAYERS.map((layer, index) => {
          const Icon = layer.icon;
          const isSelected = layer.id === activeId;
          return (
            <div key={layer.id} className="sl-blueprint__node-wrap">
              <button
                type="button"
                role="tab"
                id={`tab-${layer.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${layer.id}`}
                onClick={() => setActiveId(layer.id)}
                className={`sl-blueprint__node ${isSelected ? 'is-active' : ''}`}
              >
                <span className="sl-blueprint__node-head">
                  <Icon size={16} aria-hidden="true" />
                  <SpecLabel tone={isSelected ? 'accent' : 'muted'}>{layer.code}</SpecLabel>
                </span>
                <span className="sl-blueprint__node-name">{layer.label}</span>
              </button>
              {index < LAYERS.length - 1 && (
                <svg
                  className="sl-blueprint__connector"
                  viewBox="0 0 24 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <line x1="0" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="1.5" />
                  <polyline points="15,2 20,6 15,10" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      {/* Active Layer Detail Panel */}
      <div
        role="tabpanel"
        id={`panel-${activeLayer.id}`}
        aria-labelledby={`tab-${activeLayer.id}`}
        className="sl-blueprint__detail"
      >
        <div className="sl-blueprint__detail-head">
          <SpecLabel tone="accent">{activeLayer.code} SPECIFICATION</SpecLabel>
          <h3 className="sl-blueprint__detail-title">{activeLayer.label}</h3>
          <p className="sl-blueprint__detail-summary">{activeLayer.summary}</p>
        </div>
        <ul className="sl-blueprint__specs">
          {activeLayer.specs.map((spec) => (
            <li key={spec}>
              <span className="sl-blueprint__dot" aria-hidden="true" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
