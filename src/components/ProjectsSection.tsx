import { motion } from 'framer-motion'
import { ArrowUpRight, Building2, ExternalLink, FolderGit2, Sparkles } from 'lucide-react'
import { MORE_GITHUB_PROJECTS, PROFILE, PROJECTS } from '../data/portfolioData'
import { GitHubIcon } from './BrandIcons'
import { SectionHeader } from './MotionPrimitives'
import { EASE_OUT } from './motionVariants'

export function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-top-bar">
          <SectionHeader
            kicker="03 / Selected Work"
            title="Projects & Builds"
            subtitle="Production-oriented applications built with React, TypeScript, Tailwind CSS, and AI-assisted development workflows."
          />

          <motion.a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <GitHubIcon size={17} />
            <span>GitHub Profile</span>
            <ArrowUpRight size={16} />
          </motion.a>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) =>
            project.featured ? (
              <motion.article
                key={project.title}
                className="card card-interactive project-card project-featured"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                whileHover={{ y: -4 }}
              >
                <div>
                  <span className="project-badge">
                    <Sparkles size={13} />
                    Featured Project
                  </span>
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-subtitle">{project.subtitle}</div>
                  <p className="project-desc">{project.description}</p>

                  <ul className="bullet-list">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  <div className="tag-row" style={{ marginBottom: 18 }}>
                    {project.tech.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                      >
                        <ExternalLink size={16} />
                        <span>Live App</span>
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      aria-label={`${project.title} on GitHub`}
                    >
                      <GitHubIcon size={16} />
                      <span>GitHub</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="project-preview" aria-label="Zameen Lite dashboard metrics preview">
                  <div className="preview-bar">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Building2 size={14} style={{ color: 'var(--accent)' }} />
                      Zameen Lite · Dashboard View
                    </span>
                    <span style={{ color: 'var(--emerald)' }}>Live Insights</span>
                  </div>

                  <div className="preview-stats">
                    <div className="preview-stat">
                      <div className="preview-stat-label">Portfolio Value</div>
                      <div className="preview-stat-val">Tracked</div>
                    </div>
                    <div className="preview-stat">
                      <div className="preview-stat-label">Monthly Rent</div>
                      <div className="preview-stat-val">Automated</div>
                    </div>
                    <div className="preview-stat">
                      <div className="preview-stat-label">Occupancy Rate</div>
                      <div className="preview-stat-val" style={{ color: 'var(--emerald)' }}>
                        Monitored
                      </div>
                    </div>
                    <div className="preview-stat">
                      <div className="preview-stat-label">Expenses &amp; Vacancy</div>
                      <div className="preview-stat-val">Real-Time</div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ) : (
              <motion.article
                key={project.title}
                className="card card-interactive project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                whileHover={{ y: -4 }}
              >
                <div>
                  <span className="project-badge">
                    <FolderGit2 size={13} />
                    Web Application
                  </span>
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-subtitle">{project.subtitle}</div>
                  <p className="project-desc">{project.description}</p>

                  <ul className="bullet-list">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="tag-row" style={{ marginBottom: 18 }}>
                    {project.tech.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    aria-label={`${project.title} on GitHub`}
                  >
                    <GitHubIcon size={16} />
                    <span>GitHub</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.article>
            )
          )}

          <motion.article
            className="card card-interactive project-card github-banner"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT }}
            whileHover={{ y: -4 }}
          >
            <div style={{ width: '100%' }}>
              <span className="project-badge">
                <GitHubIcon size={13} />
                Open Source &amp; Code
              </span>
              <h3 className="project-title" style={{ fontSize: '1.32rem' }}>
                More Repositories on GitHub
              </h3>
              <p className="project-desc" style={{ marginBottom: 16 }}>
                Additional live web applications and developer utilities shipped on GitHub:
              </p>

              <div className="repo-mini-grid">
                {MORE_GITHUB_PROJECTS.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="repo-mini-card"
                  >
                    <div className="repo-mini-top">
                      <div>
                        <div className="repo-mini-title">{item.name}</div>
                        <div className="repo-mini-sub">{item.subtitle}</div>
                      </div>
                      <span className="repo-mini-icon">
                        <ExternalLink size={15} />
                      </span>
                    </div>
                    <p className="repo-mini-desc">{item.description}</p>
                  </a>
                ))}
              </div>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ alignSelf: 'flex-start' }}
            >
              <GitHubIcon size={17} />
              <span>Visit GitHub</span>
              <ArrowUpRight size={16} />
            </a>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
