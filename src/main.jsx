import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const navItems = [
  ['⌘', 'Overview'],
  ['◫', 'Projects'],
  ['◈', 'Experience'],
  ['✦', 'Skills'],
  ['✉', 'Contact'],
]

const metrics = [
  ['⌘', 'Projects shipped', '28', 'blue'],
  ['◌', 'Years building', '04', 'gold'],
  ['◫', 'Technologies', '16', 'purple'],
  ['↗', 'GitHub commits', '1.2k', 'rose'],
]

const projects = [
  ['Metricly', 'Analytics dashboard for modern product teams', 'React · Node.js', 'Live'],
  ['Fintrack', 'Personal finance with a delightful interface', 'Next.js · TypeScript', 'Live'],
  ['Swift UI Kit', 'Open-source components for fast interfaces', 'React · Storybook', 'GitHub'],
]

const skills = [
  ['React / Next.js', 92],
  ['JavaScript / TypeScript', 89],
  ['Node.js / APIs', 84],
  ['UI Engineering', 91],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@rajdeo.dev')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:hello@rajdeo.dev'
    }
  }

  return (
    <div className="dashboard-shell">
      <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
        <a className="logo" href="#overview"><i>R</i><span>rajdeo<span>dev</span></span></a>
        <div className="sidebar-label">PORTFOLIO</div>
        <nav>
          {navItems.map(([icon, label], index) => (
            <a className={index === 0 ? 'nav-link selected' : 'nav-link'} href={`#${label.toLowerCase()}`} key={label} onClick={() => setMenuOpen(false)}>
              <b>{icon}</b>{label}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="availability"><i /> Available for work</div>
          <a href="https://github.com" target="_blank" rel="noreferrer">↗ GitHub profile</a>
        </div>
      </aside>

      <main>
        <header className="app-header">
          <button className="menu-toggle" type="button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}><i /><i /></button>
          <label className="search"><span>⌕</span><input aria-label="Search portfolio" placeholder="Search portfolio..." /></label>
          <div className="header-actions">
            <a href="#contact" className="outline-button">Let’s work together ↗</a>
            <button className="avatar" type="button" aria-label="Rajdeo Kumar profile">RK</button>
          </div>
        </header>

        <section className="welcome" id="overview">
          <div className="welcome-copy">
            <div className="profile-mini">RK</div>
            <div><p>Welcome back,</p><h1>Rajdeo Kumar <span>✦</span></h1><small>Software Engineer · India</small></div>
          </div>
          <div className="welcome-art" aria-hidden="true"><span>&lt;/&gt;</span><i /><i /><i /></div>
        </section>

        <section className="metrics" aria-label="Portfolio highlights">
          {metrics.map(([icon, label, value, color]) => (
            <article className={`metric ${color}`} key={label}><i>{icon}</i><div><small>{label}</small><strong>{value}</strong></div></article>
          ))}
        </section>

        <section className="content-grid">
          <article className="panel activity-panel" id="experience">
            <div className="panel-head"><div><p>BUILD ACTIVITY</p><h2>What I’ve been working on</h2></div><button type="button">2024 ▾</button></div>
            <div className="legend"><span><i /> Frontend</span><span><i /> Backend</span></div>
            <div className="chart" aria-label="Monthly engineering activity">
              {[48, 68, 51, 88, 61, 38, 89, 62, 39, 82, 52, 84].map((height, index) => <i style={{ height: `${height}%` }} key={index} />)}
            </div>
            <div className="chart-months"><span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span></div>
          </article>

          <article className="panel profile-panel">
            <p>ABOUT ME</p>
            <div className="profile-ring"><div>RK</div></div>
            <h2>Engineer by trade.<br />Curious by nature.</h2>
            <p className="muted">I craft useful, high-performance experiences where thoughtful engineering meets refined design.</p>
            <a href="#contact">Get in touch <span>↗</span></a>
          </article>
        </section>

        <section className="bottom-grid">
          <article className="panel projects-panel" id="projects">
            <div className="panel-head"><div><p>SELECTED WORK</p><h2>Featured projects</h2></div><a href="#contact">View all ↗</a></div>
            <div className="project-list">
              {projects.map(([name, description, stack, action]) => (
                <div className="project-row" key={name}>
                  <div className="project-mark">{name[0]}</div>
                  <div className="project-detail"><strong>{name}</strong><span>{description}</span></div>
                  <small>{stack}</small><a href="#contact">{action} ↗</a>
                </div>
              ))}
            </div>
          </article>

          <article className="panel skills-panel" id="skills">
            <div className="panel-head"><div><p>TOOLKIT</p><h2>Core skills</h2></div></div>
            {skills.map(([name, level]) => <div className="skill" key={name}><div><span>{name}</span><b>{level}%</b></div><i><em style={{ width: `${level}%` }} /></i></div>)}
          </article>
        </section>

        <section className="contact-card" id="contact">
          <div><p>HAVE A PROJECT IN MIND?</p><h2>Let’s build something<br />remarkable together.</h2></div>
          <button type="button" onClick={copyEmail}>{copied ? 'Email copied!' : 'hello@rajdeo.dev'} <span>↗</span></button>
          <i className="contact-symbol">✦</i>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
