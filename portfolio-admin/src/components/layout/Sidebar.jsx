import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, User, Code2, FolderKanban,
  Briefcase, GraduationCap, Award, MessageSquare, BrainCircuit,
  ExternalLink, ChevronLeft, ChevronRight, LogOut, Settings
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearAuthSession } from '../../services/auth'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/skills', icon: Code2, label: 'Skills' },
  { to: '/projects', icon: FolderKanban, label: 'Projects' },
  { to: '/experience', icon: Briefcase, label: 'Experience' },
  { to: '/expertise', icon: BrainCircuit, label: 'Expertise' },
  { to: '/education', icon: GraduationCap, label: 'Education' },
  { to: '/certifications', icon: Award, label: 'Certifications' },
  { to: '/messages', icon: MessageSquare, label: 'Messages' },
  { to: '/my-account', icon: Settings, label: 'My Account' },
]

export default function Sidebar({ unreadCount }) {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    clearAuthSession()
    navigate('/login', { replace: true })
  }

  return (
    <aside className={`${collapsed ? 'w-16' : 'w-64'} bg-dark-200 border-r border-white/5 flex flex-col transition-all duration-300 min-h-screen relative`}>
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/5 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          P
        </div>
        {!collapsed && (
          <div>
            <p className="font-bold text-white text-sm">Portfolio</p>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`
            }
          >
            <div className="relative">
              <Icon size={18} className="flex-shrink-0" />
              {label === 'Messages' && unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </div>
            {!collapsed && <span>{label}</span>}
            {!collapsed && label === 'Messages' && unreadCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
                {unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-white/5">
          <a
            href="http://localhost:5174"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-xs text-gray-500 hover:text-accent transition-colors"
          >
            <ExternalLink size={14} />
            View Portfolio Site
          </a>
          <button
            onClick={handleLogout}
            className="w-full mt-3 flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-dark-200 border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  )
}
