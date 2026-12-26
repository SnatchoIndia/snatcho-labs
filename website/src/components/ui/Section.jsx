import './Section.css';

/**
 * Constrains horizontal page content with consistent responsive gutters.
 */
export function Container({
  size = 'default',
  className = '',
  children,
  ...props
}) {
  return (
    <div
      className={['sl-container', `sl-container--${size}`, className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Full-width editorial/engineering band establishing background surface context
 * and consistent vertical rhythm.
 */
export function Section({
  as: Component = 'section',
  surface = 'paper',
  spacing = 'default',
  container = 'default',
  className = '',
  children,
  ...props
}) {
  const isDark = surface === 'obsidian' || surface === 'deep-teal';

  return (
    <Component
      data-surface={isDark ? 'dark' : 'light'}
      className={[
        'sl-section',
        `sl-section--${surface}`,
        `sl-section--space-${spacing}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {container === false ? (
        children
      ) : (
        <Container size={container}>{children}</Container>
      )}
    </Component>
  );
}
