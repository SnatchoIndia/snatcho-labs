import { ArrowRight, CheckCircle2 } from 'lucide-react';
import './Hero.css';

export default function Hero({ onBookConsultation }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const checks = [
    'Build the right product',
    'Avoid expensive rebuilds',
    'Launch faster',
    'Stay within budget',
  ];

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg" />
      
      <div className="hero-container">
        <div className="hero-grid">
          {/* Left */}
          <div className="hero-left">
            {/* Badge */}
            <div className="hero-badge">
              <span className="hero-badge-text">Founder-led technology studio</span>
            </div>

            <h1 className="hero-title">
              Your Startup's<br />
              <span className="hero-title-accent">Tech Team</span><br />
              Without Hiring One
            </h1>

            <p className="hero-description">
              We help founders and businesses design, build and scale technology — from idea to infrastructure. From websites and ERPs to AI automation and CTO guidance.
            </p>

            <div className="hero-checks">
              {checks.map((item) => (
                <div key={item} className="hero-check-item">
                  <CheckCircle2 className="hero-check-icon" />
                  <span className="hero-check-text">{item}</span>
                </div>
              ))}
            </div>

            <div className="hero-buttons">
              <button
                onClick={onBookConsultation}
                className="hero-button-primary"
              >
                Book Free Consultation
                <ArrowRight className="hero-button-icon" />
              </button>
              <button
                onClick={() => scrollTo('founder-program')}
                className="hero-button-secondary"
              >
                Explore Founder Plans
              </button>
            </div>
          </div>

          {/* Right — visual dashboard card */}
          <div className="hero-right">
            {/* Main card */}
            <div className="hero-card">
              <div className="hero-card-header">
                <div>
                  <p className="hero-card-label">Tech Stack Status</p>
                  <p className="hero-card-title">All Systems Ready</p>
                </div>
                <div className="hero-card-status">
                  <div className="hero-status-dot" />
                  <span className="hero-status-text">Live</span>
                </div>
              </div>

              <div className="hero-card-stats">
                {[
                  { label: 'MVP Development', val: '2 wks' },
                  { label: 'CTO Guidance', val: '₹999/mo' },
                  { label: 'Cost Savings', val: '~80%' },
                  { label: 'Launches', val: '10+' },
                ].map((stat) => (
                  <div key={stat.label} className="hero-stat">
                    <p className="hero-stat-value">{stat.val}</p>
                    <p className="hero-stat-label">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="hero-card-tasks">
                {[
                  { name: 'Architecture Review', done: true },
                  { name: 'Tech Roadmap', done: true },
                  { name: 'MVP Build', done: false },
                  { name: 'Launch Ready', done: false },
                ].map((task) => (
                  <div key={task.name} className="hero-task">
                    <div className={`hero-task-checkbox ${task.done ? 'done' : ''}`}>
                      {task.done && (
                        <svg className="hero-task-check" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`hero-task-text ${task.done ? 'done' : ''}`}>{task.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info cards */}
            <div className="hero-info-card hero-info-top-right">
              <p className="hero-info-label">No lock-in contracts</p>
              <p className="hero-info-value">Cancel anytime</p>
            </div>
            <div className="hero-info-card hero-info-bottom-left">
              <p className="hero-info-label">First consultation</p>
              <p className="hero-info-value hero-info-accent">100% Free</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


