import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'

const sectionTitles = {
  about: 'About Me',
  skills: 'Technical Skills',
  projects: 'My Projects',
  experience: 'Work Experience',
  expertise: 'Core Expertise',
  education: 'Education',
  certifications: 'Certifications',
  contact: 'Get In Touch',
}

export default function Header({ profile, activeSection }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const timeStr = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
  })
  const dateStr = now.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short', day: 'numeric', month: 'short',
  })
  const hourIST = Number(
    now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false })
  )
  const isAvailable = hourIST >= 9 && hourIST < 18

  return (
    <header className="sticky top-[57px] lg:top-0 z-30 bg-[#080d16]/95 backdrop-blur-md border-b border-white/5">
      <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3">

        {/* Left: breadcrumb + current section */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs text-gray-600 hidden sm:inline">Portfolio</span>
          <span className="text-xs text-gray-600 hidden sm:inline">/</span>
          <h1 className="text-sm font-semibold text-white truncate">
            {sectionTitles[activeSection] || 'Portfolio'}
          </h1>
        </div>

        {/* Right: availability status + live clock + avatar */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className={`flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full border transition-all ${
            isAvailable
              ? 'bg-green-500/10 border-green-500/20 text-green-400'
              : 'bg-gray-800/60 border-gray-700/40 text-gray-500'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isAvailable ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
            <span className="hidden sm:inline">
              {isAvailable ? 'Available · 9AM–6PM IST' : 'Away · Back 9AM IST'}
            </span>
            <span className="sm:hidden">{isAvailable ? 'Available' : 'Away'}</span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-xs text-gray-400 tabular-nums">
            <Clock size={12} className="text-primary/60" />
            <span>{timeStr}</span>
            <span className="text-gray-600 mx-0.5">·</span>
            <span>{dateStr}</span>
          </div>

          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-purple-500/20 border border-primary/20 overflow-hidden flex items-center justify-center font-bold text-sm gradient-text flex-shrink-0">
            {profile?.profileImage
              ? <img src={profile.profileImage} alt={profile?.name || ''} className="w-full h-full object-cover" />
              : (profile?.name?.[0] ?? 'P')
            }
          </div>
        </div>
      </div>
    </header>
  )
}
