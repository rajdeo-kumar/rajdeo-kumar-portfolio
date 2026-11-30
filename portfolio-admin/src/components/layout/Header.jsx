import { Bell, Search, Moon, Sun, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearAuthSession, getAuthSession } from '../../services/auth'

function formatRemaining(ms) {
  if (ms == null) return '--:--'
  const totalSeconds = Math.max(Math.ceil(ms / 1000), 0)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export default function Header({ title, unreadCount, sessionRemainingMs, sessionTimeoutMs }) {
  const [darkMode, setDarkMode] = useState(true)
  const navigate = useNavigate()
  const authUser = getAuthSession()?.user
  const locationLabel = [authUser?.cityName, authUser?.stateName, authUser?.countryName]
    .filter(Boolean)
    .join(', ')
  const isExpiringSoon = sessionRemainingMs != null && sessionRemainingMs <= 30_000
  const showSessionTimer = sessionTimeoutMs != null

  const handleLogout = () => {
    clearAuthSession()
    navigate('/login', { replace: true })
  }

  return (
    <header className="h-16 bg-dark-200 border-b border-white/5 px-6 flex items-center justify-between sticky top-0 z-30">
      <h1 className="text-lg font-semibold text-white">{title}</h1>

      <div className="flex items-center gap-3">
        {showSessionTimer && (
          <div
            className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium ${
              isExpiringSoon
                ? 'border-yellow-500/40 bg-yellow-500/10 text-yellow-300'
                : 'border-white/10 bg-dark-300 text-gray-300'
            }`}
            title="Session timeout countdown"
          >
            <span className="text-[11px] uppercase tracking-wide">Session</span>
            <span className="font-semibold tabular-nums">{formatRemaining(sessionRemainingMs)}</span>
          </div>
        )}

        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-dark-300 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent w-48"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors">
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          )}
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
        >
          {darkMode ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <button
          onClick={handleLogout}
          className="p-2 text-gray-400 hover:text-red-400 rounded-lg hover:bg-white/5 transition-colors"
          title="Logout"
        >
          <LogOut size={18} />
        </button>

        {/* User */}
        <div className="hidden md:flex flex-col items-end leading-tight">
          <span className="text-xs text-white font-medium">{authUser?.name || 'Admin'}</span>
          {locationLabel && <span className="text-[11px] text-gray-400">{locationLabel}</span>}
        </div>
        <div className="w-8 h-8 bg-accent/20 border border-accent/30 rounded-full flex items-center justify-center text-accent font-semibold text-sm">
          {authUser?.name?.[0]?.toUpperCase() || 'A'}
        </div>
      </div>
    </header>
  )
}
