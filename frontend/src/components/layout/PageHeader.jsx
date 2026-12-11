import './PageHeader.css'

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="cl-page-header">
      <div>
        <h1 className="cl-page-header__title">{title}</h1>
        {subtitle && <p className="cl-page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="cl-page-header__actions">{actions}</div>}
    </div>
  )
}
