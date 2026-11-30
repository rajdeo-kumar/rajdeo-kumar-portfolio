import Sidebar from './Sidebar'
import Header from './Header'
import { Outlet, useLocation } from 'react-router-dom'
import { useApi } from '../../hooks/useApi'
import { useSessionTimeout } from '../../hooks/useSessionTimeout'
import { contactApi } from '../../services/api'

const pageTitles = {
  '/': 'Dashboard',
  '/profile': 'Profile Management',
  '/skills': 'Skills Management',
  '/projects': 'Projects Management',
  '/experience': 'Work Experience',
  '/expertise': 'Core Expertise',
  '/education': 'Education',
  '/certifications': 'Certifications',
  '/messages': 'Contact Messages',
  '/my-account': 'My Account',
}

export default function Layout() {
  const location = useLocation()
  const { data: countData } = useApi(contactApi.getUnreadCount)
  const { remainingMs, timeoutMs } = useSessionTimeout()
  const unreadCount = countData?.count || 0
  const title = pageTitles[location.pathname] || 'Admin'

  return (
    <div className="flex min-h-screen bg-dark-300">
      <Sidebar unreadCount={unreadCount} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={title} unreadCount={unreadCount} sessionRemainingMs={remainingMs} sessionTimeoutMs={timeoutMs} />
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
