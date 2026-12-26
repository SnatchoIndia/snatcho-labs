import './Badge.css';

/**
 * Compact status/category pill using WCAG AA contrast-verified semantic tokens.
 */
export function Badge({
  variant = 'neutral',
  className = '',
  children,
  ...props
}) {
  return (
    <span
      className={['sl-badge', `sl-badge--${variant}`, className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </span>
  );
}
