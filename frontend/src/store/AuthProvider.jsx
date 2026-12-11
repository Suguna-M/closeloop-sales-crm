import { useCallback, useMemo, useState } from 'react'
import { DEMO_USER } from '@/data/seedData'
import { AuthContext } from '@/store/contexts'

const AUTH_STORAGE_KEY = 'closeloop_auth_user_v1'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser)

  const login = useCallback((email, password) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (
      normalizedEmail === DEMO_USER.email.toLowerCase() &&
      password === DEMO_USER.password
    ) {
      const sessionUser = {
        id: DEMO_USER.id,
        name: DEMO_USER.name,
        firstName: DEMO_USER.firstName,
        email: DEMO_USER.email,
        role: DEMO_USER.role,
        initials: DEMO_USER.initials,
      }
      setUser(sessionUser)
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser))
      } catch {
        // ignore storage quota issues
      }
      return { ok: true, user: sessionUser }
    }
    return {
      ok: false,
      error: 'Incorrect email or password. Please try again.',
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
