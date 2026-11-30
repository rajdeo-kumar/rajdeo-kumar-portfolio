import { Award, ExternalLink, Calendar } from 'lucide-react'

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function Certifications({ certifications }) {
  if (!certifications?.length) return null

  return (
    <section id="certifications" className="py-12 md:py-14 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="section-title">My <span className="gradient-text">Certifications</span></h2>
          <p className="section-subtitle">Credentials and achievements</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map(cert => (
            <div key={cert.id} className="card p-5 hover:-translate-y-1 transition-transform">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award size={22} className="text-yellow-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm leading-snug">{cert.name}</h3>
                  <p className="text-primary text-xs mt-0.5">{cert.issuer}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
                <Calendar size={11} />
                Issued {formatDate(cert.issueDate)}
                {cert.expiryDate && ` · Expires ${formatDate(cert.expiryDate)}`}
              </div>

              {cert.description && <p className="text-xs text-gray-400 line-clamp-2 mb-3">{cert.description}</p>}

              {cert.credentialUrl && (
                <a href={cert.credentialUrl} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                  <ExternalLink size={11} /> Verify Credential
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
