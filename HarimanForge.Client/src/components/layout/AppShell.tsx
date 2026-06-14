import { useState, type PropsWithChildren } from 'react'
import { Bell, Building2, ChevronDown, ChevronRight, Factory, LogOut, Menu, Moon, Search, Sun, UserCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../ui/button'
import { findNavItem, navigationItems, type NavItem } from './navigation'

type AppShellProps = PropsWithChildren<{
  activePageId: string
  onNavigate: (pageId: string) => void
}>

export function AppShell({ activePageId, onNavigate, children }: AppShellProps) {
  const { user, logout } = useAuth()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const companyName = user?.companyName ?? 'Hariman Forge'
  const branchName = user?.branchName ?? 'Main Branch'
  const { item: activeItem, trail } = findNavItem(activePageId)

  function toggleTheme() {
    document.documentElement.classList.toggle('light')
  }

  function handleNavigate(pageId: string) {
    onNavigate(pageId)
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-[#313a46] light:bg-[#f4f6f9] light:text-[#313a46]">
      <div className="min-h-screen">
        <header className="sticky top-0 z-20 border-b border-[#313944] bg-[#3b424c] text-[#d7dce2] shadow-sm">
          <div className="flex min-h-16 items-center justify-between gap-4 px-4 md:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <Button className="h-9 w-9 shrink-0 border-[#56606d] bg-[#454d58] px-0 text-[#d7dce2] hover:bg-[#515a66] lg:hidden" title="Menu" onClick={() => setIsMobileMenuOpen((value) => !value)}>
                <Menu size={18} />
              </Button>
              <button className="flex h-12 w-36 shrink-0 items-center justify-start overflow-hidden" title="Hariman Forge" onClick={() => handleNavigate('dashboard')}>
                <img className="h-11 w-auto object-contain" src="/brand/hariman-forge-sidebar-logo.png" alt="Hariman Forge" />
              </button>
              <div className="hidden h-10 w-80 items-center gap-2 rounded-full border border-[#56606d] bg-[#454d58] px-4 text-[#b7c0cc] md:flex">
                <Search size={16} />
                <span className="text-sm">Search...</span>
              </div>
              <div className="min-w-0 md:hidden">
                <div className="truncate text-sm font-semibold text-white">{activeItem.label}</div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div className="hidden items-center gap-3 rounded-md border border-[#56606d] bg-[#454d58] px-3 py-2 text-xs text-[#d7dce2] md:flex">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 size={13} className="text-[#7dd3fc]" />
                  {companyName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Factory size={13} className="text-[#7dd3fc]" />
                  {branchName}
                </span>
              </div>
              <Button className="h-9 w-9 border-[#56606d] bg-[#454d58] px-0 text-[#d7dce2] hover:bg-[#515a66] hover:text-white" title="Notifications">
                <Bell size={17} />
              </Button>
              <Button className="h-9 w-9 border-[#56606d] bg-[#454d58] px-0 text-[#d7dce2] hover:bg-[#515a66] hover:text-white" title="Toggle theme" onClick={toggleTheme}>
                <Moon className="light:hidden" size={17} />
                <Sun className="hidden light:block" size={17} />
              </Button>
              <div className="relative">
                <Button className="h-9 border-[#56606d] bg-[#454d58] px-2 text-[#d7dce2] hover:bg-[#515a66] hover:text-white" title="Profile menu" onClick={() => setIsProfileOpen((value) => !value)}>
                  <UserCircle size={17} />
                  <span className="hidden max-w-36 truncate text-sm sm:inline">{user?.fullName ?? user?.email}</span>
                  <ChevronDown size={14} />
                </Button>
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-md border border-[#d9dee7] bg-white p-2 shadow-xl">
                    <div className="border-b border-[#e5e9f0] px-3 py-2">
                      <div className="truncate text-sm font-medium text-[#313a46]">{user?.fullName ?? user?.email}</div>
                      <div className="mt-1 truncate text-xs text-[#8a96a8]">{user?.roles.join(', ') || 'User'}</div>
                    </div>
                    <button className="mt-2 flex h-9 w-full items-center gap-2 rounded-md px-3 text-left text-sm text-[#526071] hover:bg-[#f0f3f8] hover:text-[#2563eb]" onClick={logout}>
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <HorizontalNav activePageId={activePageId} isMobileOpen={isMobileMenuOpen} onNavigate={handleNavigate} />
        </header>

        <div className="border-b border-[#d9dee7] bg-white px-4 py-3 md:px-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#6c757d]">
            {trail.map((crumb, index) => (
              <span key={crumb.id} className="inline-flex items-center gap-2">
                <span className={index === trail.length - 1 ? 'font-semibold text-[#313a46]' : undefined}>{crumb.label}</span>
                {index < trail.length - 1 && <ChevronRight size={14} />}
              </span>
            ))}
          </div>
        </div>

        <main className="p-4 md:p-6" aria-label={activeItem.label}>
          {children}
        </main>

        <footer className="border-t border-[#d9dee7] bg-white px-4 py-3 text-center text-sm text-[#6c757d] md:px-6">
          Hariman Forge V1.0 Designed and developed by Ashish for Hariman Technologies
        </footer>
      </div>
    </div>
  )
}

function HorizontalNav({ activePageId, isMobileOpen, onNavigate }: { activePageId: string; isMobileOpen: boolean; onNavigate: (pageId: string) => void }) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <nav className={[isMobileOpen ? 'block' : 'hidden', 'border-t border-[#49515c] bg-[#3b424c] px-4 py-2 lg:block lg:py-0 md:px-6'].join(' ')} aria-label="Horizontal navigation">
      <div className="flex min-w-0 flex-col gap-1 lg:flex-row lg:items-center">
        {navigationItems.map((item) => (
          <HorizontalMenuItem key={item.id} item={item} activePageId={activePageId} openId={openId} setOpenId={setOpenId} onNavigate={onNavigate} />
        ))}
      </div>
    </nav>
  )
}

function HorizontalMenuItem({ item, activePageId, openId, setOpenId, onNavigate }: { item: NavItem; activePageId: string; openId: string | null; setOpenId: (id: string | null) => void; onNavigate: (pageId: string) => void }) {
  const Icon = item.icon
  const hasChildren = Boolean(item.children?.length)
  const isActive = item.id === activePageId || Boolean(item.children?.some((child) => child.id === activePageId))
  const isOpen = openId === item.id

  return (
    <div className="relative" onMouseEnter={() => hasChildren && setOpenId(item.id)} onMouseLeave={() => hasChildren && setOpenId(null)}>
      <button
        className={['flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition', isActive ? 'text-white' : 'text-[#c4cbd4] hover:bg-[#49515c] hover:text-white'].join(' ')}
        onClick={() => {
          if (hasChildren) {
            setOpenId(isOpen ? null : item.id)
            return
          }
          onNavigate(item.id)
        }}
      >
        <Icon size={16} />
        {item.label}
        {hasChildren && <ChevronDown size={14} className={isOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />}
      </button>
      {hasChildren && isOpen && (
        <div className="absolute left-0 top-full z-40 grid max-h-[70vh] min-w-64 grid-cols-1 gap-1 overflow-y-auto rounded-b-md border border-[#d9dee7] bg-white p-2 shadow-xl">
          {item.children?.map((child) => {
            const ChildIcon = child.icon
            const isChildActive = child.id === activePageId
            return (
              <button key={child.id} className={['flex h-9 items-center gap-2 rounded-md px-3 text-left text-sm transition', isChildActive ? 'bg-[#eaf2ff] text-[#2563eb]' : 'text-[#526071] hover:bg-[#f0f3f8] hover:text-[#2563eb]'].join(' ')} onClick={() => onNavigate(child.id)}>
                <ChildIcon size={15} />
                {child.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
