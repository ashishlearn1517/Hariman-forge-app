import type { PropsWithChildren } from 'react'
import { useAuth } from '../context/AuthContext'
import { LoginPage } from '../pages/LoginPage'

export function ProtectedRoute({ children }: PropsWithChildren) {
  const { user } = useAuth()
  return user ? children : <LoginPage />
}
