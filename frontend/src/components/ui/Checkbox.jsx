import { CheckIcon } from './Icons'
import './Checkbox.css'

export function Checkbox({ checked, onChange, ariaLabel }) {
  return (
    <label className="cl-checkbox">
      <input
        type="checkbox"
        className="cl-checkbox__input"
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
      />
      <span className="cl-checkbox__box">{checked && <CheckIcon />}</span>
    </label>
  )
}
