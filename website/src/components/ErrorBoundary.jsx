import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            backgroundColor: '#020909',
            color: '#F2F7F5',
            padding: '24px',
            textAlign: 'center',
            fontFamily: 'var(--font-sans)',
          }}
        >
          <div style={{ maxWidth: '30rem' }}>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
              Unable to render this view
            </h1>
            <p style={{ fontSize: '0.95rem', color: '#C2D1CC', marginBottom: '1.5rem' }}>
              An unexpected interface error occurred. Please reload the page to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                minHeight: '44px',
                padding: '0 1.25rem',
                backgroundColor: '#00D99F',
                color: '#020909',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: '600',
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
