import { useEffect } from 'react'
import { CloseIcon } from './Icons'
import './Modal.css'

export function Modal({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="cl-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="cl-modal">
        <div className="cl-modal__header">
          <h2 className="cl-modal__title">{title}</h2>
          <button
            type="button"
            className="cl-modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="cl-modal__body">{children}</div>
        {footer && <div className="cl-modal__footer">{footer}</div>}
      </div>
    </div>
  )
}
