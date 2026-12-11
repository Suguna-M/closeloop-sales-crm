import { useEffect, useMemo, useRef, useState } from 'react'
import { Avatar, Button } from '@/components/ui'
import { CloseIcon, MenuIcon } from '@/components/ui/Icons'
import { ROUTES } from '@/config/constants'
import { useAuth, useCrm, useRouter } from '@/hooks/useAppContexts'
import { formatCurrency } from '@/utils/formatters'
import './Topbar.css'

export function Topbar({ onOpenMobileMenu, onQuickCreate }) {
  const { user, logout } = useAuth()
  const {
    leads,
    deals,
    contacts,
    companies,
    tasks,
    globalSearch,
    setGlobalSearch,
    resetDemoData,
  } = useCrm()
  const { path, navigate } = useRouter()

  const [searchOpen, setSearchOpen] = useState(false)
  const [newMenuOpen, setNewMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  const searchRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false)
      }
      if (rightRef.current && !rightRef.current.contains(event.target)) {
        setNewMenuOpen(false)
        setProfileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase()
    if (!q) return []

    const matchedLeads = leads
      .filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.company.toLowerCase().includes(q) ||
          l.owner.toLowerCase().includes(q),
      )
      .slice(0, 3)
      .map((l) => ({
        id: l.id,
        primary: l.name,
        meta: `${l.company} · Score ${l.score}`,
        type: 'Lead',
        route: ROUTES.LEADS,
        state: { openLeadId: l.id },
      }))

    const matchedDeals = deals
      .filter(
        (d) =>
          d.company.toLowerCase().includes(q) ||
          d.title.toLowerCase().includes(q) ||
          d.stage.toLowerCase().includes(q),
      )
      .slice(0, 3)
      .map((d) => ({
        id: d.id,
        primary: d.company,
        meta: `${formatCurrency(d.value)} · ${d.stage}`,
        type: 'Deal',
        route: ROUTES.PIPELINE,
        state: { openDealId: d.id },
      }))

    const matchedContacts = contacts
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.company.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q),
      )
      .slice(0, 2)
      .map((c) => ({
        id: c.id,
        primary: c.name,
        meta: `${c.role} · ${c.company}`,
        type: 'Contact',
        route: ROUTES.CONTACTS,
        state: { openContactId: c.id },
      }))

    const matchedCompanies = companies
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.industry.toLowerCase().includes(q),
      )
      .slice(0, 2)
      .map((c) => ({
        id: c.id,
        primary: c.name,
        meta: `${c.industry} · ${c.location}`,
        type: 'Company',
        route: ROUTES.COMPANIES,
        state: { openCompanyId: c.id },
      }))

    const matchedTasks = tasks
      .filter((t) => t.title.toLowerCase().includes(q))
      .slice(0, 2)
      .map((t) => ({
        id: t.id,
        primary: t.title,
        meta: t.dueLabel,
        type: 'Task',
        route: ROUTES.TASKS,
        state: null,
      }))

    return [
      ...matchedLeads,
      ...matchedDeals,
      ...matchedContacts,
      ...matchedCompanies,
      ...matchedTasks,
    ]
  }, [globalSearch, leads, deals, contacts, companies, tasks])

  const showNewButton = path === ROUTES.DASHBOARD

  return (
    <header className="cl-topbar">
      <div className="cl-topbar__left" ref={searchRef}>
        <button
          type="button"
          className="cl-topbar__menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </button>

        <div className="cl-topbar__search-wrap">
          <input
            type="search"
            className="cl-topbar__search"
            placeholder="Search leads, contacts, deals..."
            aria-label="Search leads, contacts, deals"
            value={globalSearch}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setGlobalSearch(e.target.value)
              setSearchOpen(true)
            }}
          />
          {globalSearch && (
            <button
              type="button"
              className="cl-topbar__clear"
              aria-label="Clear search"
              onClick={() => setGlobalSearch('')}
            >
              <CloseIcon size={13} />
            </button>
          )}
        </div>

        {searchOpen && globalSearch.trim() && (
          <div className="cl-search-dropdown" role="listbox">
            {searchResults.length === 0 ? (
              <div className="cl-search-dropdown__empty">
                No results for “{globalSearch}”
              </div>
            ) : (
              searchResults.map((item) => (
                <button
                  key={`${item.type}_${item.id}`}
                  type="button"
                  className="cl-search-dropdown__item"
                  onClick={() => {
                    navigate(item.route, item.state)
                    setSearchOpen(false)
                  }}
                >
                  <div>
                    <div className="cl-search-dropdown__primary">
                      {item.primary}
                    </div>
                    <div className="cl-search-dropdown__meta">{item.meta}</div>
                  </div>
                  <span className="cl-search-dropdown__tag">{item.type}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <div className="cl-topbar__right" ref={rightRef}>
        {showNewButton && (
          <div className="cl-dropdown-wrap">
            <Button
              size="md"
              onClick={() => {
                setNewMenuOpen((prev) => !prev)
                setProfileMenuOpen(false)
              }}
            >
              + New
            </Button>
            {newMenuOpen && (
              <div className="cl-menu-popover" role="menu">
                <button
                  type="button"
                  className="cl-menu-popover__item"
                  role="menuitem"
                  onClick={() => {
                    setNewMenuOpen(false)
                    onQuickCreate('lead')
                  }}
                >
                  New Lead
                </button>
                <button
                  type="button"
                  className="cl-menu-popover__item"
                  role="menuitem"
                  onClick={() => {
                    setNewMenuOpen(false)
                    onQuickCreate('deal')
                  }}
                >
                  New Deal
                </button>
                <button
                  type="button"
                  className="cl-menu-popover__item"
                  role="menuitem"
                  onClick={() => {
                    setNewMenuOpen(false)
                    onQuickCreate('task')
                  }}
                >
                  New Task
                </button>
                <button
                  type="button"
                  className="cl-menu-popover__item"
                  role="menuitem"
                  onClick={() => {
                    setNewMenuOpen(false)
                    onQuickCreate('contact')
                  }}
                >
                  New Contact
                </button>
              </div>
            )}
          </div>
        )}

        <div className="cl-dropdown-wrap">
          <button
            type="button"
            className="cl-avatar-btn"
            aria-label="Open account menu"
            aria-expanded={profileMenuOpen}
            onClick={() => {
              setProfileMenuOpen((prev) => !prev)
              setNewMenuOpen(false)
            }}
          >
            <Avatar initials={user?.initials || 'AC'} />
          </button>

          {profileMenuOpen && (
            <div className="cl-menu-popover" role="menu">
              <div className="cl-menu-popover__header">
                <div className="cl-menu-popover__name">
                  {user?.name || 'Alex Carter'}
                </div>
                <div className="cl-menu-popover__email">
                  {user?.email || 'alex.carter@acmecorp.com'}
                </div>
              </div>
              <button
                type="button"
                className="cl-menu-popover__item"
                role="menuitem"
                onClick={() => {
                  resetDemoData()
                  setProfileMenuOpen(false)
                }}
              >
                Reset demo data
              </button>
              <button
                type="button"
                className="cl-menu-popover__item cl-menu-popover__item--danger"
                role="menuitem"
                onClick={() => {
                  setProfileMenuOpen(false)
                  logout()
                  navigate(ROUTES.LOGIN)
                }}
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
