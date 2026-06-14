import { useState } from 'react'
import { AppShell } from './components/layout/AppShell'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { useAuth } from './context/AuthContext'
import { ProtectedRoute } from './routes/ProtectedRoute'
import { findNavItem } from './components/layout/navigation'
import { ShellPlaceholderPage } from './pages/ShellPlaceholderPage'

function App() {
  const { user } = useAuth()
  const [activePageId, setActivePageId] = useState('dashboard')
  const { item } = findNavItem(activePageId)

  if (!user) return <LoginPage />
  return (
    <ProtectedRoute>
      <AppShell activePageId={activePageId} onNavigate={setActivePageId}>
        {activePageId === 'dashboard' ? <DashboardPage /> : <ShellPlaceholderPage item={item} />}
      </AppShell>
    </ProtectedRoute>
  )
}

export default App
