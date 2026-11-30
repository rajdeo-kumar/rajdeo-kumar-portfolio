import { useState } from 'react'
import { Menu, X, LayoutDashboard, User, Sparkles, Briefcase, GraduationCap, Phone, Award, ExternalLink, Download } from 'lucide-react'

const links = [
  { label: 'About', href: '#about', icon: User },
  { label: 'Skills', href: '#skills', icon: Sparkles },
  { label: 'Projects', href: '#projects', icon: LayoutDashboard },
  { label: 'Experience', href: '#experience', icon: Briefcase },
  { label: 'Expertise', href: '#expertise', icon: Sparkles },
  { label: 'Education', href: '#education', icon: GraduationCap },
  { label: 'Certifications', href: '#certifications', icon: Award },
  { label: 'Contact', href: '#contact', icon: Phone },
]

export default function Navbar({ profile, activeSection = 'about' }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const SidebarBody = (
    <div className="h-full flex flex-col bg-[#0b1220] border-r border-white/10">
      <div className="p-4 border-b border-white/10">
        <div className="card p-5 text-center hover:border-white/5">
          <a href="#about" className="block">
            <div className="w-28 h-28 rounded-full mx-auto mb-4 bg-gradient-to-br from-primary/20 to-purple-500/20 overflow-hidden border-2 border-primary/20">
              {profile?.profileImage
                ? <img src={profile.profileImage} alt={profile?.name || 'Profile'} className="w-full h-full object-cover" />
                : <div className="w-full h-full flex items-center justify-center text-4xl font-bold gradient-text">{profile?.name?.[0] || 'P'}</div>
              }
            </div>
            <h3 className="text-xl font-bold text-white mb-1">{profile?.name || 'Portfolio'}</h3>
            <p className="text-primary text-sm font-medium">{profile?.title || 'Frontend Dashboard'}</p>
          </a>
          {profile?.availabilityStatus && (
            <span className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full mt-4">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
              {profile.availabilityStatus}
            </span>
          )}
          {profile?.resumeUrl && (
            <div className="mt-4">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary text-sm w-full justify-center"
              >
                <Download size={16} /> Download Resume
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="p-4 space-y-1 overflow-y-auto">
        {links.map(({ label, href, icon: Icon }) => {
          const isActive = activeSection === href.substring(1)
          return (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-primary/20 text-white border border-primary/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </a>
          )
        })}
      </div>

      <div className="mt-auto p-4 border-t border-white/10">
        <a
          href="http://localhost:5173/login"
          target="_blank"
          rel="noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 text-sm border border-primary/40 text-primary px-3 py-2 rounded-lg hover:bg-primary/10 transition-colors"
        >
          <ExternalLink size={15} />
          Admin Panel
        </a>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 lg:block z-40">
        {SidebarBody}
      </aside>

      <div className="lg:hidden fixed top-0 inset-x-0 z-50 bg-[#0b1220]/95 backdrop-blur border-b border-white/10">
        <div className="px-4 py-3 flex items-center justify-between">
          <a href="#about" className="text-base font-bold gradient-text">
            {profile?.name || 'Portfolio'}
          </a>
          <button className="text-gray-300" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 pt-[57px] bg-black/50">
          <div className="w-72 max-w-[85vw] h-full">
            {SidebarBody}
          </div>
          <button
            className="absolute inset-0 -z-10"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu overlay"
          />
        </div>
      )}
    </>
  )
}
