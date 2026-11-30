import { useState, useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useApi } from './hooks/useApi'
import { portfolioApi } from './services/api'
import Navbar from './components/Navbar'
import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Expertise from './components/Expertise'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

const SECTIONS = ['about', 'skills', 'projects', 'experience', 'expertise', 'education', 'certifications', 'contact']

export default function App() {
  const { data: profileList } = useApi(portfolioApi.getProfile)
  const { data: skills } = useApi(portfolioApi.getSkills)
  const { data: projects } = useApi(portfolioApi.getProjects)
  const { data: experience } = useApi(portfolioApi.getExperience)
  const { data: expertise } = useApi(portfolioApi.getExpertise)
  const { data: education } = useApi(portfolioApi.getEducation)
  const { data: certifications } = useApi(portfolioApi.getCertifications)

  const profile = Array.isArray(profileList) ? profileList[0] : profileList
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )
    // slight delay so sections are rendered
    const t = setTimeout(() => {
      SECTIONS.forEach(id => {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      })
    }, 300)
    return () => { clearTimeout(t); observer.disconnect() }
  }, [])

  return (
    <BrowserRouter>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: { background: '#111827', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' },
        }}
      />
      <div className="min-h-screen">
        <Navbar profile={profile} activeSection={activeSection} />
        <div className="lg:pl-72">
          {/* pt-[57px] offsets the mobile fixed top bar; removed on lg since sidebar handles layout */}
          <div className="pt-[57px] lg:pt-0">
            <Header profile={profile} activeSection={activeSection} />
            <main>
              <About profile={profile} />
              <Skills skills={skills} />
              <Projects projects={projects} />
              <Experience experience={experience} />
              <Expertise expertise={expertise} />
              <Education education={education} />
              <Certifications certifications={certifications} />
              <Contact profile={profile} />
            </main>
            <Footer profile={profile} />
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}
