import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Heading } from '../ui';
import './WorkflowComparison.css';

const SCENARIOS = [
  {
    id: 'enquiries',
    label: 'Customer Enquiries',
    manualTitle: 'Scattered chats & missed follow-ups',
    manualPoints: [
      'Website messages land buried inside a general email inbox',
      'Staff spend evenings retyping customer details into spreadsheets',
      'No confirmation email goes out unless someone replies manually',
    ],
    automatedTitle: 'Captured, routed & acknowledged cleanly',
    automatedPoints: [
      'Validated website enquiry logs straight into your tracking workflow',
      'Instant team notification shows customer need, budget range & reply link',
      'Customer receives prompt confirmation without manual copy-paste',
    ],
  },
  {
    id: 'operations',
    label: 'Orders & Stock',
    manualTitle: 'Multiple Excel sheets that disagree',
    manualPoints: [
      'Branch updates arrive via phone calls and WhatsApp photos',
      'Finance waits until week-end to reconcile dispatch vs invoices',
      'Accidental formula edits break shared master spreadsheets',
    ],
    automatedTitle: 'One role-based business portal',
    automatedPoints: [
      'Sales, dispatch, and finance inspect one shared, live system',
      'Role permissions prevent accidental edits to prices or historical logs',
      'Clear daily overview without chasing managers on messaging apps',
    ],
  },
  {
    id: 'launch',
    label: 'Idea to Launch',
    manualTitle: 'Oversized quotes & stalled prototypes',
    manualPoints: [
      'Unclear proposals bundle features nobody asked for yet',
      'Early budget vanishes before real customers ever test the product',
      'Locked-in vendor code becomes expensive to change later',
    ],
    automatedTitle: 'Scoped milestones & clean ownership',
    automatedPoints: [
      'Free 20-minute scoping conversation filters out non-essential complexity',
      'Focused Version 1 ships with clean authentication, billing & docs',
      'Full Git repository and cloud accounts stay 100% under your ownership',
    ],
  },
];

export function WorkflowComparison() {
  const [scenarioId, setScenarioId] = useState('enquiries');
  const [mode, setMode] = useState('after');

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];

  return (
    <div className="wfc-container">
      <div className="wfc-controls">
        <div className="wfc-scenario-pills" role="tablist" aria-label="Compare business workflows">
          {SCENARIOS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === scenarioId}
              onClick={() => setScenarioId(item.id)}
              className={`wfc-pill ${item.id === scenarioId ? 'is-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="wfc-mode-toggle" role="group" aria-label="View state">
          <button
            type="button"
            onClick={() => setMode('before')}
            className={`wfc-mode-btn ${mode === 'before' ? 'is-before' : ''}`}
          >
            Before: Manual Chaos
          </button>
          <button
            type="button"
            onClick={() => setMode('after')}
            className={`wfc-mode-btn ${mode === 'after' ? 'is-after' : ''}`}
          >
            After: Connected System
          </button>
        </div>
      </div>

      <div className="wfc-grid">
        <div
          className={`wfc-card wfc-card--manual ${mode === 'before' ? 'is-highlighted' : 'is-dimmed'}`}
        >
          <span className="wfc-badge wfc-badge--manual">Before · Manual Friction</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scenario.id}-manual`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Heading level={3} size="h4">
                {scenario.manualTitle}
              </Heading>
              <ul className="wfc-list">
                {scenario.manualPoints.map((pt) => (
                  <li key={pt}>
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="wfc-arrow" aria-hidden="true">
          <ArrowRight size={20} />
        </div>

        <div
          className={`wfc-card wfc-card--auto ${mode === 'after' ? 'is-highlighted' : 'is-dimmed'}`}
        >
          <span className="wfc-badge wfc-badge--auto">After · Built to Fit</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scenario.id}-auto`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Heading level={3} size="h4">
                {scenario.automatedTitle}
              </Heading>
              <ul className="wfc-list">
                {scenario.automatedPoints.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
