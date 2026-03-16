import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../utils/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)

  // Hydrate user from stored token on mount
  useEffect(() => {
    const token = localStorage.getItem('ph_token')
    if (!token) { setLoading(false); return }
    api.get('/auth/me')
      .then(res => setUser(res.data.data || res.data.user || res.data))
      .catch(() => localStorage.removeItem('ph_token'))
      .finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (email, password, role) => {
    const res = await api.post('/auth/login', { email, password, role })
    const data = res.data.data  // ← backend wraps in data
    localStorage.setItem('ph_token', data.token)
    setUser(data)
    return data
  }, [])

  const register = useCallback(async (payload) => {
    const res = await api.post('/auth/register', payload)
    const data = res.data.data  // ← backend wraps in data
    localStorage.setItem('ph_token', data.token)
    setUser(data)
    return data
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('ph_token')
    setUser(null)
  }, [])

  const updateUser = useCallback((updates) => {
    setUser(prev => prev ? { ...prev, ...updates } : prev)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export default AuthContext