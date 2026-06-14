import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'
import { api } from '../lib/api'

type CurrentUser = {
  id: string
  email: string
  fullName?: string
  companyId: string
  branchId: string
  companyName?: string
  branchName?: string
  roles: string[]
  permissions: string[]
}

type AuthContextValue = {
  user: CurrentUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<CurrentUser | null>(() => {
    const cached = localStorage.getItem('hf.user')
    return cached ? JSON.parse(cached) : null
  })

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password })
    localStorage.setItem('hf.accessToken', data.accessToken)
    localStorage.setItem('hf.refreshToken', data.refreshToken)
    localStorage.setItem('hf.user', JSON.stringify(data.user))
    setUser(data.user)
  }

  async function logout() {
    const refreshToken = localStorage.getItem('hf.refreshToken')
    if (refreshToken) {
      await api.post('/auth/logout', { refreshToken }).catch(() => undefined)
    }
    localStorage.removeItem('hf.accessToken')
    localStorage.removeItem('hf.refreshToken')
    localStorage.removeItem('hf.user')
    setUser(null)
  }

  const value = useMemo(() => ({ user, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
