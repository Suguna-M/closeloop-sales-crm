import { useCallback, useEffect, useMemo, useState } from 'react'
import { ROUTES } from '@/config/constants'
import { RouterContext } from '@/store/contexts'

const VALID_ROUTES = new Set(Object.values(ROUTES))

function resolvePath(pathname) {
  if (VALID_ROUTES.has(pathname)) return pathname
  return ROUTES.DASHBOARD
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => resolvePath(window.location.pathname))
  const [routeState, setRouteState] = useState(null)

  useEffect(() => {
    const handlePopState = () => {
      setPath(resolvePath(window.location.pathname))
      setRouteState(null)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((nextPath, state = null) => {
    const normalized = VALID_ROUTES.has(nextPath) ? nextPath : ROUTES.DASHBOARD
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized)
    }
    setPath(normalized)
    setRouteState(state)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const clearRouteState = useCallback(() => {
    setRouteState(null)
  }, [])

  const value = useMemo(
    () => ({ path, routeState, navigate, clearRouteState }),
    [path, routeState, navigate, clearRouteState],
  )

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  )
}
