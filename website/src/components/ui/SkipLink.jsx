import './SkipLink.css';

export function SkipLink({ href = '#main-content', children = 'Skip to main content' }) {
  return (
    <a className="sl-skip-link" href={href}>
      {children}
    </a>
  );
}
