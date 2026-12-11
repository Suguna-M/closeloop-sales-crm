import { useEffect } from 'react'
import { CloseIcon } from './Icons'
import './Drawer.css'

export function Drawer({ open, onClose, title, subtitle, children, footer }) {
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
      className="cl-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <aside className="cl-drawer">
        <div className="cl-drawer__header">
          <div>
            <h2 className="cl-drawer__title">{title}</h2>
            {subtitle && <p className="cl-drawer__subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="cl-modal__close"
            onClick={onClose}
            aria-label="Close detail panel"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="cl-drawer__body">{children}</div>
        {footer && <div className="cl-drawer__footer">{footer}</div>}
      </aside>
    </div>
  )
}
