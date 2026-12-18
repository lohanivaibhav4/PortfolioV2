import { motion } from 'framer-motion'
import { Briefcase, FileDown, GraduationCap, Mail, MapPin, Phone } from 'lucide-react'
import { EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolioData'
import { RevealBlock, SectionHeader } from './MotionPrimitives'
import { EASE_OUT } from './motionVariants'

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          kicker="01 / About Me"
          title="Engineering Experience & Education"
          subtitle="Bridging real-world business operations with scalable full-stack web and mobile architectures."
        />

        <RevealBlock className="card about-summary-card">
          <p className="about-summary-text">{PROFILE.summary}</p>
          <div className="about-meta-stack">
            <div className="about-meta-item">
              <MapPin size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span>{PROFILE.location}</span>
            </div>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="about-meta-item"
              style={{ fontWeight: 600 }}
            >
              <FileDown size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span>Download Resume</span>
            </a>
            <div style={{ display: 'flex', gap: 8 }}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-btn"
                aria-label="Send Email"
                title="Send Email"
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
                href="#contact"
                className="btn btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.84rem', flex: 1 }}
              >
                Contact Details
              </a>
            </div>
          </div>
        </RevealBlock>

        <div className="about-split">
          <div>
            <h3 className="subsection-heading">
              <Briefcase size={19} style={{ color: 'var(--accent)' }} />
              <span>Professional Experience</span>
            </h3>

            <div className="timeline">
              {EXPERIENCES.map((exp, idx) => (
                <motion.article
                  key={`${exp.company}-${exp.role}`}
                  className="card card-interactive exp-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                  whileHover={{ y: -3 }}
                >
                  <div className="exp-top">
                    <div>
                      <h4 className="exp-role">{exp.role}</h4>
                      <div className="exp-company">
                        {exp.company} · {exp.type}
                      </div>
                    </div>
                    <div className="exp-meta">
                      <span className="exp-period">{exp.period}</span>
                      <span className="exp-location">
                        <MapPin size={13} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="bullet-list">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="tag-row">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="subsection-heading">
              <GraduationCap size={20} style={{ color: 'var(--accent)' }} />
              <span>Education</span>
            </h3>

            <div className="edu-stack">
              {EDUCATION.map((edu, idx) => (
                <motion.article
                  key={edu.degree}
                  className="card card-interactive edu-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                  whileHover={{ y: -3 }}
                >
                  <h4 className="edu-degree">{edu.degree}</h4>
                  <div className="edu-school">{edu.institution}</div>
                  <p className="edu-desc">{edu.description}</p>
                  <div className="edu-footer">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <MapPin size={13} />
                      {edu.location}
                    </span>
                    <span className="score-badge">{edu.score}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
