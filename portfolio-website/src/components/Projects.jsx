import { useState } from 'react'
import { Github, ExternalLink, Star } from 'lucide-react'

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('all')

  if (!projects?.length) return null

  const filtered = filter === 'featured'
    ? projects.filter(p => p.featured)
    : projects

  return (
    <section id="projects" className="py-12 md:py-14 bg-[#0d1117] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="section-title">My <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">Things I've built</p>

          <div className="flex justify-center gap-3 mt-4">
            {['all', 'featured'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                  filter === f ? 'bg-primary text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
                }`}>
                {f === 'featured' ? '⭐ Featured' : 'All Projects'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} reverse={i % 2 !== 0} />
          ))}
        </div>
        
      </div>
    </section>
  )
}

function ProjectCard({ project, reverse }) {
  const hasImage = Boolean(project.imageUrl)

  return (
    <div className={`card overflow-hidden group flex flex-col hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 ${hasImage ? `sm:flex-row ${reverse ? 'sm:flex-row-reverse' : ''}` : ''}`}>

      {/* Image — only rendered when imageUrl exists */}
      {hasImage && (
        <div className="relative w-full sm:w-2/5 min-h-[220px] sm:min-h-0 flex-shrink-0 overflow-hidden bg-[#090e1a]">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* edge fade toward content panel */}
          <div className={`absolute inset-y-0 w-16 bg-gradient-to-r from-transparent to-[#111827] hidden sm:block ${reverse ? 'left-0 scale-x-[-1]' : 'right-0'}`} />
          {project.featured && (
            <div className="absolute top-3 left-3 flex items-center gap-1 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs px-2.5 py-1 rounded-full">
              <Star size={10} /> Featured
            </div>
          )}
        </div>
      )}

      {/* Content — full width when no image, 60% when image present */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 gap-4">

        {/* Title row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-white text-lg leading-snug">{project.title}</h3>
            {!hasImage && project.featured && (
              <span className="flex items-center gap-1 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs px-2.5 py-1 rounded-full">
                <Star size={10} /> Featured
              </span>
            )}
          </div>
          <span className={`text-[10px] px-2.5 py-1 rounded-full flex-shrink-0 mt-0.5 font-medium ${
            project.status === 'completed'
              ? 'bg-green-500/10 text-green-400 border border-green-500/20'
              : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
          }`}>
            {project.status}
          </span>
        </div>

        {/* Full description — no line clamp */}
        <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>

        {/* All tech tags — no slice limit */}
        {project.technologies && (
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.split(',').map(t => (
              <span key={t} className="tag">{t.trim()}</span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex items-center gap-4 pt-3 border-t border-white/5 mt-auto">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Github size={15} /> View Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm text-primary hover:text-primary-dark transition-colors font-medium"
            >
              <ExternalLink size={15} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
