import { Github, Linkedin, Twitter, Heart } from 'lucide-react'

export default function Footer({ profile }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#080d16] border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-bold text-white gradient-text">{profile?.name || 'Portfolio'}</p>
            <p className="text-xs text-gray-500 mt-1">{profile?.title}</p>
          </div>

          <div className="flex gap-3">
            {profile?.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                <Github size={15} />
              </a>
            )}
            {profile?.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                <Linkedin size={15} />
              </a>
            )}
            {profile?.twitterUrl && (
              <a href={profile.twitterUrl} target="_blank" rel="noreferrer" className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                <Twitter size={15} />
              </a>
            )}
          </div>

          <p className="text-xs text-gray-600 flex items-center gap-1">
            © {year} Built with <Heart size={11} className="text-red-500" /> using React & Spring Boot
          </p>
        </div>
      </div>
    </footer>
  )
}
