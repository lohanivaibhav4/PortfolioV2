import { motion } from 'framer-motion'
import { Code, Cpu, Database, Layers, Wrench } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { SectionHeader } from './MotionPrimitives'
import { EASE_OUT } from './motionVariants'

const CATEGORY_ICONS = [Code, Layers, Database, Wrench, Cpu]

export function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          kicker="02 / Technical Skills"
          title="Tools & Engineering Stack"
          subtitle="A practical full-stack toolkit spanning frontend interfaces, cross-platform mobile apps, backend APIs, databases, and computer science fundamentals."
        />

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length]
            return (
              <motion.article
                key={category.title}
                className="card card-interactive skill-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: EASE_OUT }}
                whileHover={{ y: -4 }}
              >
                <div className="skill-card-head">
                  <div className="skill-icon-box">
                    <Icon size={19} />
                  </div>
                  <div>
                    <h3 className="skill-title">{category.title}</h3>
                    <p className="skill-subtitle">{category.subtitle}</p>
                  </div>
                </div>

                <div className="skill-pills">
                  {category.items.map((item) => (
                    <motion.span
                      key={item}
                      className="skill-pill"
                      whileHover={{ scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
