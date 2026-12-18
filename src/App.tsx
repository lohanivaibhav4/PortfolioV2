import { useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { Code2, FileDown, Mail, Phone } from 'lucide-react'
import { AboutSection } from './components/AboutSection'
import { AwardsSection } from './components/AwardsSection'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './components/BrandIcons'
import { ContactSection } from './components/ContactSection'
import { HeroSection } from './components/HeroSection'
import { Navbar, type NavItem } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { PROFILE } from './data/portfolioData'
import { useTheme } from './hooks/useTheme'

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
]

function App() {
  const { theme, toggleTheme } = useTheme()
  const [activeSection, setActiveSection] = useState('home')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    )

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="ambient-bg" aria-hidden="true" />
        <motion.div className="scroll-progress" style={{ scaleX }} />

        <Navbar
          items={NAV_ITEMS}
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <AwardsSection />
          <ContactSection />
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Framer
              Motion.
            </span>

            <div className="footer-links" style={{ gap: 10 }}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-btn"
                aria-label="Email"
                title="Email"
              >
                <Mail size={16} />
              </a>
              <a
                href={PROFILE.phoneHref}
                className="icon-btn"
                aria-label="Call"
                title="Call"
              >
                <Phone size={16} />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon size={16} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LeetCode"
                title="LeetCode"
              >
                <Code2 size={16} />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Download Resume"
                title="Download Resume"
              >
                <FileDown size={16} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App
