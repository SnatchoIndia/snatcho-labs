import './Surface.css';

/**
 * Reusable container surface with single-layer elevation discipline
 * (hairline border OR soft directional shadow, never conflicting ghost cards).
 */
export function Surface({
  as: Component = 'div',
  variant = 'outlined',
  padding = 'md',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const isDark = variant === 'dark' || variant === 'elevated-dark';

  return (
    <Component
      data-surface={isDark ? 'dark' : undefined}
      className={[
        'sl-surface',
        `sl-surface--${variant}`,
        `sl-surface--pad-${padding}`,
        interactive ? 'sl-surface--interactive' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Component>
  );
}
