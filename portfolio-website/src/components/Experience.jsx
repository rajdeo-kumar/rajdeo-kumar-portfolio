import { Briefcase, MapPin, ExternalLink } from 'lucide-react'

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function Experience({ experience }) {
  if (!experience?.length) return null

  return (
    <section id="experience" className="py-12 md:py-14 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
          <p className="section-subtitle">My professional journey</p>
        </div>

        <div className="flex flex-col gap-5">
          {experience.map(exp => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ exp }) {
  return (
    <div className="card overflow-hidden group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <div className="p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h3 className="text-lg font-bold text-white leading-snug">{exp.position}</h3>
            <div className="mt-1 flex items-center gap-2 flex-wrap">
              {exp.companyUrl ? (
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary font-medium hover:underline flex items-center gap-1"
                >
                  {exp.company}
                  <ExternalLink size={12} />
                </a>
              ) : (
                <span className="text-primary font-medium">{exp.company}</span>
              )}
              {exp.location && (
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin size={11} />
                  {exp.location}
                </span>
              )}
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-sm text-gray-400">
              {formatDate(exp.startDate)} – {exp.isCurrent ? 'Present' : formatDate(exp.endDate)}
            </p>
            {exp.isCurrent && (
              <span className="inline-flex mt-1 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full">
                Current
              </span>
            )}
          </div>
        </div>

        {exp.description && (
          <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
        )}

        {exp.technologies && (
          <div className="flex flex-wrap gap-1.5">
            {exp.technologies.split(',').map(t => (
              <span key={t} className="tag">{t.trim()}</span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/5">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Briefcase size={12} className="text-primary/70" />
            <span>Professional Experience</span>
          </div>
          {exp.companyUrl && (
            <a
              href={exp.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
            >
              <ExternalLink size={11} />
              Company Website
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
