import { useId } from 'react';
import './FormField.css';

function FieldWrapper({ id, label, required, hint, error, children }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="sl-field">
      {label && (
        <label className="sl-field__label" htmlFor={id}>
          <span>{label}</span>
          {required && (
            <span className="sl-field__required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children({
        id,
        'aria-invalid': Boolean(error) || undefined,
        'aria-describedby':
          [errorId, hintId].filter(Boolean).join(' ') || undefined,
        required,
      })}
      {hint && !error && (
        <p id={hintId} className="sl-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="sl-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({
  id: providedId,
  label,
  hint,
  error,
  required = false,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const id = providedId || generatedId;

  return (
    <FieldWrapper
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      {(fieldProps) => (
        <input
          className={[
            'sl-input',
            error ? 'sl-input--error' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...fieldProps}
          {...props}
        />
      )}
    </FieldWrapper>
  );
}

export function Textarea({
  id: providedId,
  label,
  hint,
  error,
  required = false,
  rows = 4,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const id = providedId || generatedId;

  return (
    <FieldWrapper
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      {(fieldProps) => (
        <textarea
          rows={rows}
          className={[
            'sl-input',
            'sl-textarea',
            error ? 'sl-input--error' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...fieldProps}
          {...props}
        />
      )}
    </FieldWrapper>
  );
}

export function Select({
  id: providedId,
  label,
  hint,
  error,
  required = false,
  options = [],
  placeholder,
  className = '',
  children,
  ...props
}) {
  const generatedId = useId();
  const id = providedId || generatedId;

  return (
    <FieldWrapper
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      {(fieldProps) => (
        <select
          className={[
            'sl-input',
            'sl-select',
            error ? 'sl-input--error' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...fieldProps}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
          {children}
        </select>
      )}
    </FieldWrapper>
  );
}

export function Checkbox({
  id: providedId,
  label,
  error,
  required = false,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={['sl-checkbox-field', className].filter(Boolean).join(' ')}>
      <label className="sl-checkbox-label" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          className="sl-checkbox-input"
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={errorId}
          {...props}
        />
        <span className="sl-checkbox-text">{label}</span>
      </label>
      {error && (
        <p id={errorId} className="sl-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
