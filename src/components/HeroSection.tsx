import { motion } from 'framer-motion'
import { ArrowRight, Code2, FileDown, Mail, MapPin, Phone, Terminal } from 'lucide-react'
import { HERO_METRICS, PROFILE } from '../data/portfolioData'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './BrandIcons'
import { EASE_OUT } from './motionVariants'

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <div className="availability-pill">
              <span className="pulse-dot" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m {PROFILE.name}.{' '}
              <span className="hero-gradient-text">Full-Stack Developer.</span>
            </h1>

            <p className="hero-description">
              I work closely with clients from discovery to launch to build dependable web platforms
              and React Native mobile apps—combining MERN and Next.js engineering with AI-assisted
              workflows and end-to-end quality testing.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>Explore Projects</span>
                <ArrowRight size={17} />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <FileDown size={17} />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon size={17} />
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LeetCode — 200+ Problems Solved"
                title="LeetCode (200+ Problems Solved)"
              >
                <Code2 size={17} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-btn"
                aria-label="Send Email"
                title="Send Email"
              >
                <Mail size={17} />
              </a>
              <a
                href={PROFILE.phoneHref}
                className="icon-btn"
                aria-label="Call"
                title="Call"
              >
                <Phone size={17} />
              </a>
              <span className="social-link-pill" style={{ cursor: 'default' }}>
                <MapPin size={15} />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT }}
            whileHover={{ y: -4 }}
            className="dev-card"
          >
            <div className="dev-card-header">
              <div className="window-dots" aria-hidden="true">
                <span className="dot-red" />
                <span className="dot-yellow" />
                <span className="dot-green" />
              </div>
              <span
                className="mono"
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Terminal size={13} />
                developer.profile.ts
              </span>
            </div>

            <pre className="code-block">
              <code>
                <span className="code-muted">{'// Full-Stack & Mobile Engineer'}</span>
                {'\n'}
                <span className="code-key">const</span> engineer = {'{\n'}
                {'  '}name: <span className="code-str">&apos;{PROFILE.name}&apos;</span>,{'\n'}
                {'  '}stack: [<span className="code-str">&apos;MERN&apos;</span>,{' '}
                <span className="code-str">&apos;Next.js&apos;</span>,{' '}
                <span className="code-str">&apos;React Native&apos;</span>],{'\n'}
                {'  '}delivery: <span className="code-str">&apos;Enterprise &amp; Global Freelance&apos;</span>,{'\n'}
                {'  '}problemSolving: <span className="code-str">&apos;200+ LeetCode Solved&apos;</span>,{'\n'}
                {'  '}workflow: <span className="code-str">&apos;AI-Assisted Dev &amp; QA Testing&apos;</span>
                {'\n}'};
              </code>
            </pre>

            <div className="hero-metrics">
              {HERO_METRICS.map((metric) => (
                <div key={metric.value} className="metric-box">
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-label">{metric.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
