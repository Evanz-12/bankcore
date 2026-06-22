import { useEffect } from 'react'
import { useAuthStore } from '../store/auth.store'
import { getMe } from '../api/auth.api'

export function useAuth() {
  const { user, token, isAuthenticated, logout, setUser } = useAuthStore()

  useEffect(() => {
    if (token && !user) {
      getMe()
        .then((u) => setUser(u))
        .catch(() => logout())
    }
  }, [token, user, setUser, logout])

  return { user, token, isAuthenticated, logout }
}
