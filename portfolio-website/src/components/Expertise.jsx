import { BrainCircuit, Sparkles } from 'lucide-react'

function parseHighlights(text) {
  if (!text) return []
  return text
    .split('\n')
    .map(line => line.replace(/^[\s.*\-·]+/, '').trim())
    .filter(Boolean)
}

export default function Expertise({ expertise }) {
  if (!expertise?.length) return null

  return (
    <section id="expertise" className="py-12 md:py-14 bg-[#0d1117] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="section-title">Core <span className="gradient-text">Expertise</span></h2>
          <p className="section-subtitle">Extensive hands-on experience across architecture, development, DevOps, and data platforms</p>
        </div>

        <div className="flex flex-col gap-5">
          {expertise.map(item => (
            <div
              key={item.id}
              className="card overflow-hidden group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <BrainCircuit size={18} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                  </div>
                  <span className="inline-flex text-xs bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full">
                    {item.experienceYears}
                  </span>
                </div>

                <ul className="space-y-2">
                  {parseHighlights(item.highlights).map((line, index) => (
                    <li key={`${item.id}-${index}`} className="text-sm text-gray-400 leading-relaxed flex gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-white/5">
                  <div className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                    <Sparkles size={12} className="text-primary/70" />
                    <span>Specialized Expertise</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

