import './EmptyState.css'

export function EmptyState({ title, description, action }) {
  return (
    <div className="cl-empty">
      <p className="cl-empty__title">{title}</p>
      {description && <p className="cl-empty__desc">{description}</p>}
      {action && <div className="cl-empty__action">{action}</div>}
    </div>
  )
}
