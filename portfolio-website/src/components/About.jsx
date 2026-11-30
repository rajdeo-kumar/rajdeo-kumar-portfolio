import { Mail, Phone, MapPin, Calendar } from 'lucide-react'

export default function About({ profile }) {
  if (!profile) return null

  return (
    <section id="about" className="py-12 md:py-14 scroll-mt-16 bg-[#0d1117]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
          <p className="section-subtitle">Get to know me better</p>
        </div>

        <div className="card overflow-hidden">
          <div className="p-6 sm:p-7 border-b border-white/5">
            <h3 className="text-lg font-semibold text-white mb-3">About</h3>
            <p className="text-gray-400 leading-relaxed">{profile.bio}</p>
          </div>

          <div className="p-6 sm:p-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.email && (
                <div className="card bg-[#0d1320] border border-white/5 p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm text-white">{profile.email}</p>
                  </div>
                </div>
              )}
              {profile.phone && (
                <div className="card bg-[#0d1320] border border-white/5 p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-sm text-white">{profile.phone}</p>
                  </div>
                </div>
              )}
              {profile.location && (
                <div className="card bg-[#0d1320] border border-white/5 p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm text-white">{profile.location}</p>
                  </div>
                </div>
              )}
              {profile.yearsOfExperience && (
                <div className="card bg-[#0d1320] border border-white/5 p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Calendar size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Experience</p>
                    <p className="text-sm text-white">{profile.yearsOfExperience}+ Years</p>
                  </div>
                </div>
              )}
              {profile.yearsOfExperience && (
                <div className="card bg-[#0d1320] border border-white/5 p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Calendar size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">GitHub</p>
                    <p className="text-sm text-white">{profile.yearsOfExperience}+ Years</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
