import './Typography.css';

/**
 * Semantic heading primitive supporting deliberate display & section scales.
 */
export function Heading({
  level = 2,
  size,
  balance = true,
  className = '',
  children,
  ...props
}) {
  const Tag = `h${Math.min(6, Math.max(1, level))}`;
  const resolvedSize = size || `h${Math.min(4, Math.max(1, level))}`;

  return (
    <Tag
      className={[
        'sl-heading',
        `sl-heading--${resolvedSize}`,
        balance ? 'sl-heading--balance' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * Body & lead copy primitive enforcing readable measure (65-75ch) and contrast.
 */
export function Text({
  as: Component = 'p',
  variant = 'body',
  measure = 'prose',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={[
        'sl-text',
        `sl-text--${variant}`,
        measure ? `sl-text--measure-${measure}` : '',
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

/**
 * Purposeful JetBrains Mono label for architecture identifiers, specs, and routes.
 */
export function SpecLabel({
  as: Component = 'span',
  tone = 'muted',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      translate="no"
      className={['sl-spec-label', `sl-spec-label--${tone}`, className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Component>
  );
}
