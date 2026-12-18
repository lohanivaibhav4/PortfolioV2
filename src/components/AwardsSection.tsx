import { motion } from 'framer-motion'
import { Award, BadgeCheck, Code2, ExternalLink, Trophy } from 'lucide-react'
import { AWARDS } from '../data/portfolioData'
import { SectionHeader } from './MotionPrimitives'
import { EASE_OUT } from './motionVariants'

export function AwardsSection() {
  return (
    <section id="awards" className="section">
      <div className="container">
        <SectionHeader
          kicker="04 / Achievements & Awards"
          title="Recognition, Milestones & Certifications"
          subtitle="Hackathon wins, algorithmic problem-solving milestones, and verified certifications."
        />

        <div className="awards-grid">
          {AWARDS.map((item, idx) => {
            const isAward = item.category === 'Award'
            const isAchievement = item.category === 'Achievement'
            const iconClass = isAward ? 'award' : isAchievement ? 'achievement' : 'cert'

            return (
              <motion.article
                key={item.title}
                className="card card-interactive award-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                whileHover={{ y: -4 }}
              >
                <div className="award-top">
                  <div className={`award-icon ${iconClass}`}>
                    {isAward ? (
                      <Trophy size={20} />
                    ) : isAchievement ? (
                      <Code2 size={20} />
                    ) : (
                      <BadgeCheck size={20} />
                    )}
                  </div>
                  <span className="award-date">{item.date}</span>
                </div>

                <div>
                  <span
                    className="chip"
                    style={{ marginBottom: 10, fontSize: '0.73rem', padding: '3px 9px' }}
                  >
                    <Award size={12} />
                    {item.category}
                  </span>
                  <h3 className="award-title">{item.title}</h3>
                  <div className="award-issuer">{item.issuer}</div>
                </div>

                <p className="award-desc">{item.description}</p>

                {item.projects && item.projects.length > 0 && (
                  <div className="mini-projects-wrap">
                    <span className="mini-projects-label">Certification Projects</span>
                    <div className="mini-projects-row">
                      {item.projects.map((proj) => (
                        <a
                          key={proj.name}
                          href={proj.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mini-project-link"
                        >
                          <span>{proj.name}</span>
                          <span className="mini-sub">· {proj.subtitle}</span>
                          <ExternalLink size={13} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {item.credentialUrl && (
                  <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                    >
                      <ExternalLink size={15} />
                      <span>{item.credentialLabel ?? 'View Certificate'}</span>
                    </a>
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
