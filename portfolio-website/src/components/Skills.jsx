import { useState } from 'react'

export default function Skills({ skills }) {
  const [activeCategory, setActiveCategory] = useState('All')

  if (!skills?.length) return null

  const categories = ['All', ...new Set(skills.map(s => s.category))]
  const filtered = activeCategory === 'All' ? skills : skills.filter(s => s.category === activeCategory)

  const grouped = filtered.reduce((acc, s) => {
    const cat = s.category || 'Other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(s)
    return acc
  }, {})

  return (
    <section id="skills" className="py-12 md:py-14 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
          <p className="section-subtitle">Technologies I work with</p>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {activeCategory === 'All' ? (
          Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="mb-8">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-primary rounded-sm rotate-45 inline-block" />
                {category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {items.map(skill => <SkillCard key={skill.id} skill={skill} />)}
              </div>
            </div>
          ))
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filtered.map(skill => <SkillCard key={skill.id} skill={skill} />)}
          </div>
        )}
      </div>
    </section>
  )
}

function SkillCard({ skill }) {
  return (
    <div className="card p-4 hover:-translate-y-1 transition-transform cursor-default">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-white">{skill.name}</span>
        <span className="text-xs text-primary">{skill.proficiency}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"
          style={{ width: `${skill.proficiency}%`, transition: 'width 1s ease' }}
        />
      </div>
    </div>
  )
}
