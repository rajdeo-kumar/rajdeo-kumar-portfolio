import { GraduationCap, Calendar } from 'lucide-react'

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function Education({ education }) {
  if (!education?.length) return null

  return (
    <section id="education" className="py-12 md:py-14 bg-[#0d1117] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="section-title">My <span className="gradient-text">Education</span></h2>
          <p className="section-subtitle">Academic background</p>
        </div>

        <div className="flex flex-col gap-5">
          {education.map(edu => (
            <EducationCard key={edu.id} edu={edu} />
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationCard({ edu }) {
  return (
    <div className="card overflow-hidden group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <div className="p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <GraduationCap size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white leading-snug">
                {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
              </h3>
              <p className="text-primary text-sm font-medium mt-1">{edu.institution}</p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-sm text-gray-400">
              {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
            </p>
            {edu.grade && (
              <span className="inline-flex mt-1 text-xs bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full">
                Grade: {edu.grade}
              </span>
            )}
          </div>
        </div>

        {edu.description && (
          <p className="text-gray-400 text-sm leading-relaxed">{edu.description}</p>
        )}

        <div className="flex items-center gap-1.5 pt-3 border-t border-white/5 text-xs text-gray-500">
          <Calendar size={12} className="text-primary/70" />
          <span>Academic Timeline</span>
        </div>
      </div>
    </div>
  )
}
