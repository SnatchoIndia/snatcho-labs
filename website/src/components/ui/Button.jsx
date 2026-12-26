import './Button.css';

/**
 * Polymorphic accessible button/action link primitive.
 * Supports button, anchor, or router Link via `as` prop.
 */
export function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  className = '',
  children,
  type,
  ...props
}) {
  const isNativeButton = Component === 'button';
  const resolvedDisabled = disabled || loading;

  const classes = [
    'sl-btn',
    `sl-btn--${variant}`,
    `sl-btn--${size}`,
    loading ? 'sl-btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      className={classes}
      type={isNativeButton ? type || 'button' : undefined}
      disabled={isNativeButton ? resolvedDisabled : undefined}
      aria-disabled={!isNativeButton && resolvedDisabled ? true : undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span className="sl-btn__spinner" aria-hidden="true" />}
      {!loading && leftIcon && (
        <span className="sl-btn__icon" aria-hidden="true">
          {leftIcon}
        </span>
      )}
      <span className="sl-btn__label">{children}</span>
      {!loading && rightIcon && (
        <span className="sl-btn__icon sl-btn__icon--trailing" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </Component>
  );
}
