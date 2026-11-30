import { Github, Linkedin, Twitter, Globe, Download, ArrowDown, Mail } from 'lucide-react'

export default function Hero({ profile }) {
  if (!profile) {
    return (
      <section id="home" className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading portfolio...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="home" className="min-h-screen flex items-center relative hero-glow">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="animate-fade-up">
            {profile.availabilityStatus && (
              <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-sm px-4 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                {profile.availabilityStatus}
              </div>
            )}
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
              Hi, I'm <span className="gradient-text">{profile.name}</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-primary font-semibold mb-6">{profile.title}</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
              {profile.bio}
            </p>

            {/* Stats */}
            {profile.yearsOfExperience && (
              <div className="flex gap-8 mb-8">
                <div>
                  <p className="text-3xl font-bold text-white">{profile.yearsOfExperience}+</p>
                  <p className="text-sm text-gray-500">Years Experience</p>
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-8">
              <a href="#contact" className="btn-primary">
                <Mail size={18} /> Hire Me
              </a>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-outline">
                  <Download size={18} /> Download Resume
                </a>
              )}
            </div>

            {/* Socials */}
            <div className="flex gap-4">
              {profile.githubUrl && (
                <a href={profile.githubUrl} target="_blank" rel="noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 rounded-lg flex items-center justify-center text-gray-400 transition-colors">
                  <Github size={18} />
                </a>
              )}
              {profile.linkedinUrl && (
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 rounded-lg flex items-center justify-center text-gray-400 transition-colors">
                  <Linkedin size={18} />
                </a>
              )}
              {profile.twitterUrl && (
                <a href={profile.twitterUrl} target="_blank" rel="noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 rounded-lg flex items-center justify-center text-gray-400 transition-colors">
                  <Twitter size={18} />
                </a>
              )}
              {profile.websiteUrl && (
                <a href={profile.websiteUrl} target="_blank" rel="noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 rounded-lg flex items-center justify-center text-gray-400 transition-colors">
                  <Globe size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Avatar */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 border border-primary/20 overflow-hidden animate-float">
                {profile.profileImage
                  ? <img src={profile.profileImage} alt={profile.name} className="w-full h-full object-cover" />
                  : (
                    <div className="w-full h-full flex items-center justify-center text-7xl font-bold gradient-text">
                      {profile.name?.[0]}
                    </div>
                  )
                }
              </div>
              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl -z-10 scale-110" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 animate-bounce">
          <ArrowDown size={18} />
        </div>
      </div>
    </section>
  )
}
