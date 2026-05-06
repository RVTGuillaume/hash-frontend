import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import * as authSvc from '../services/authService'

const Ctx = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const u = localStorage.getItem('hg_user')
      const t = localStorage.getItem('hg_token')
      if (u && t) setUser(JSON.parse(u))
    } catch (_) { logout() }
    setLoading(false)
  }, [])

  const persist = (user, token) => {
    localStorage.setItem('hg_token', token)
    localStorage.setItem('hg_user', JSON.stringify(user))
    setUser(user)
  }

  const login = useCallback(async (email, password) => {
    const { user, token } = await authSvc.login(email, password)
    persist(user, token)
    return user
  }, [])

  const register = useCallback(async (email, password) => {
    const { user, token } = await authSvc.register(email, password)
    persist(user, token)
    return user
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('hg_token')
    localStorage.removeItem('hg_user')
    setUser(null)
  }, [])

  return (
    <Ctx.Provider value={{ user, loading, login, register, logout, isAuth: !!user }}>
      {children}
    </Ctx.Provider>
  )
}

export const useAuth = () => useContext(Ctx)
