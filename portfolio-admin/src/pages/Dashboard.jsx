import { useApi } from '../hooks/useApi'
import { dashboardApi } from '../services/api'
import { StatCard, PageLoader } from '../components/ui'
import { Code2, FolderKanban, Briefcase, GraduationCap, Award, MessageSquare, Star } from 'lucide-react'
import { getAuthSession } from '../services/auth'

export default function Dashboard() {
  const { data: stats, loading } = useApi(dashboardApi.getStats)
  const authUser = getAuthSession()?.user
  const locationLabel = [authUser?.cityName, authUser?.stateName, authUser?.countryName]
    .filter(Boolean)
    .join(', ')

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="card bg-gradient-to-r from-accent/20 to-purple-500/20 border-accent/20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Welcome back! 👋</h2>
            <p className="text-gray-400 text-sm">Manage your portfolio content from here</p>
            <div className="mt-3 space-y-1 text-xs text-gray-300">
              {authUser?.email && <p>Email: {authUser.email}</p>}
              {authUser?.mobileNo && <p>Mobile: {authUser.mobileNo}</p>}
              {locationLabel && <p>Location: {locationLabel}</p>}
            </div>
          </div>
          <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-accent text-2xl">
            🚀
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Code2} label="Total Skills" value={stats?.totalSkills ?? 0} color="blue" />
        <StatCard icon={FolderKanban} label="Total Projects" value={stats?.totalProjects ?? 0} color="purple" />
        <StatCard icon={Star} label="Featured Projects" value={stats?.featuredProjects ?? 0} color="orange" />
        <StatCard icon={Briefcase} label="Experience" value={stats?.totalExperiences ?? 0} color="green" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={GraduationCap} label="Education" value={stats?.totalEducation ?? 0} color="accent" />
        <StatCard icon={Award} label="Certifications" value={stats?.totalCertifications ?? 0} color="orange" />
        <StatCard icon={MessageSquare} label="Unread Messages" value={stats?.unreadMessages ?? 0} color="red" trend={`${stats?.totalMessages ?? 0} total messages`} />
      </div>

      {/* Quick Links */}
      <div className="card">
        <h3 className="text-base font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Add Skill', href: '/skills', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
            { label: 'Add Project', href: '/projects', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
            { label: 'Add Experience', href: '/experience', color: 'bg-green-500/10 text-green-400 border-green-500/20' },
            { label: 'View Messages', href: '/messages', color: 'bg-red-500/10 text-red-400 border-red-500/20' },
          ].map(item => (
            <a key={item.href} href={item.href}
              className={`${item.color} border rounded-lg p-4 text-center text-sm font-medium hover:opacity-80 transition-opacity`}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
