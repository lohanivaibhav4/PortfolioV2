import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import type { Theme } from '../hooks/useTheme'
import { InstagramIcon, LinkedInIcon } from './BrandIcons'

export interface NavItem {
  id: string
  label: string
}

interface NavbarProps {
  items: NavItem[]
  activeSection: string
  theme: Theme
  onToggleTheme: () => void
}

export function Navbar({ items, activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)

  const handleOpenContact = () => {
    setContactOpen(false)
    setMobileOpen(false)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="navbar-wrap">
      <motion.nav
        className="navbar"
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
      >
        <a href="#home" className="brand" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark">{PROFILE.initials}</span>
          <span>{PROFILE.name}</span>
        </a>

        <div className="nav-links">
          {items.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    className="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                style={{ display: 'inline-flex' }}
              >
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <div
            className="nav-contact-wrap"
            onMouseEnter={() => setContactOpen(true)}
            onMouseLeave={() => setContactOpen(false)}
          >
            <a
              href="#contact"
              className="nav-cta"
              aria-haspopup="true"
              aria-expanded={contactOpen}
              onFocus={() => setContactOpen(true)}
            >
              <Mail size={15} />
              <span>Contact</span>
            </a>

            <AnimatePresence>
              {contactOpen && (
                <motion.div
                  className="nav-contact-popover"
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  role="menu"
                  aria-label="Quick contact links"
                >
                  <a
                    href={PROFILE.phoneHref}
                    className="popover-icon-btn"
                    aria-label="Call"
                    title="Call"
                    role="menuitem"
                  >
                    <Phone size={16} />
                  </a>
                  <a
                    href="#contact"
                    className="popover-icon-btn"
                    aria-label="Go to Contact section"
                    title="Open Contact"
                    role="menuitem"
                    onClick={(e) => {
                      e.preventDefault()
                      handleOpenContact()
                    }}
                  >
                    <Mail size={16} />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="popover-icon-btn"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    role="menuitem"
                  >
                    <LinkedInIcon size={16} />
                  </a>
                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="popover-icon-btn"
                    aria-label="Instagram"
                    title="Instagram"
                    role="menuitem"
                  >
                    <InstagramIcon size={16} />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="mobile-contact-icons">
              <a
                href={PROFILE.phoneHref}
                className="icon-btn"
                aria-label="Call"
                title="Call"
                onClick={() => setMobileOpen(false)}
              >
                <Phone size={16} />
              </a>
              <a
                href="#contact"
                className="icon-btn"
                aria-label="Go to Contact section"
                title="Open Contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleOpenContact()
                }}
              >
                <Mail size={16} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
                onClick={() => setMobileOpen(false)}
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
                onClick={() => setMobileOpen(false)}
              >
                <InstagramIcon size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
