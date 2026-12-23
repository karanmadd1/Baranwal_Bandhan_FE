import { createContext, useContext, useMemo, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('bb_token'))
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bb_user') || 'null') } catch { return null }
  })

  const login = async (credentials) => {
    const { data } = await api.post('/api/auth/login', credentials)
    const jwt = data.token
    if (!jwt) throw new Error('Login response did not contain a token.')
    localStorage.setItem('bb_token', jwt)
    setToken(jwt)
    const me = await api.get('/api/auth/me')
    localStorage.setItem('bb_user', JSON.stringify(me.data))
    setUser(me.data)
    return me.data
  }

  const register = (payload) => api.post('/api/auth/register', payload)
  const logout = () => {
    localStorage.removeItem('bb_token')
    localStorage.removeItem('bb_user')
    setToken(null); setUser(null)
  }

  const refreshUser = async () => {
    const { data } = await api.get('/api/auth/me')
    localStorage.setItem('bb_user', JSON.stringify(data)); setUser(data)
    return data
  }

  const value = useMemo(() => ({ token, user, login, register, logout, refreshUser, isAuthenticated: Boolean(token) }), [token, user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
