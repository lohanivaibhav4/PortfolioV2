import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { EASE_OUT } from './motionVariants'

interface SectionHeaderProps {
  kicker: string
  title: string
  subtitle?: string
}

export function SectionHeader({ kicker, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
    >
      <span className="section-kicker">{kicker}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </motion.div>
  )
}

interface RevealBlockProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function RevealBlock({ children, className, delay = 0 }: RevealBlockProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}
