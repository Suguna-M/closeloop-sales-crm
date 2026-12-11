import { useId } from 'react'
import { ChevronDownIcon } from './Icons'
import './Select.css'

export function Select({
  label,
  options = [],
  size = 'md',
  fullWidth = false,
  id,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const selectId = id || generatedId

  const control = (
    <div
      className={`cl-select-wrap ${fullWidth ? 'cl-select-wrap--full' : ''} ${className}`.trim()}
    >
      <select
        id={selectId}
        className={`cl-select ${size === 'lg' ? 'cl-select--lg' : ''}`.trim()}
        {...props}
      >
        {options.map((opt) => {
          const value = typeof opt === 'string' ? opt : opt.value
          const optLabel = typeof opt === 'string' ? opt : opt.label
          return (
            <option key={value} value={value}>
              {optLabel}
            </option>
          )
        })}
      </select>
      <span className="cl-select-icon">
        <ChevronDownIcon />
      </span>
    </div>
  )

  if (!label) return control

  return (
    <div className="cl-field">
      <label htmlFor={selectId} className="cl-field__label">
        {label}
      </label>
      {control}
    </div>
  )
}
