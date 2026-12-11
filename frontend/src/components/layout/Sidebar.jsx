import { NAV_ITEMS, ROUTES } from '@/config/constants'
import { useRouter } from '@/hooks/useAppContexts'
import './Sidebar.css'

export function Sidebar({ mobileOpen, onCloseMobile }) {
  const { path, navigate } = useRouter()

  const handleNavigate = (targetPath) => {
    navigate(targetPath)
    onCloseMobile()
  }

  return (
    <>
      {mobileOpen && (
        <div
          className="cl-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`cl-sidebar ${mobileOpen ? 'cl-sidebar--open' : ''}`.trim()}
        aria-label="Primary navigation"
      >
        <button
          type="button"
          className="cl-sidebar__brand"
          onClick={() => handleNavigate(ROUTES.DASHBOARD)}
        >
          CloseLoop
        </button>

        <nav className="cl-sidebar__nav">
          {NAV_ITEMS.map((item) => {
            const isActive = path === item.path
            return (
              <button
                key={item.id}
                type="button"
                className={`cl-sidebar__item ${isActive ? 'cl-sidebar__item--active' : ''}`.trim()}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavigate(item.path)}
              >
                {item.label}
              </button>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
