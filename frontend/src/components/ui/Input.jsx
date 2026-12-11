import { useId } from 'react'
import './Input.css'

export function Input({
  label,
  error,
  multiline = false,
  id,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <div className={`cl-field ${className}`.trim()}>
      {label && (
        <label htmlFor={inputId} className="cl-field__label">
          {label}
        </label>
      )}
      {multiline ? (
        <textarea
          id={inputId}
          className={`cl-field__textarea ${error ? 'cl-field__input--error' : ''}`.trim()}
          {...props}
        />
      ) : (
        <input
          id={inputId}
          className={`cl-field__input ${error ? 'cl-field__input--error' : ''}`.trim()}
          {...props}
        />
      )}
      {error && <span className="cl-field__error">{error}</span>}
    </div>
  )
}
