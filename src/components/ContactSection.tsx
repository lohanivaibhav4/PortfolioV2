import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './BrandIcons'
import { RevealBlock, SectionHeader } from './MotionPrimitives'

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    )
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    )
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${mailSubject}&body=${mailBody}`

    window.open(gmailUrl, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          kicker="05 / Contact"
          title="Let's Build Something Together"
          subtitle={`Have an opportunity, project idea, or engineering role in mind? Reach out directly at ${PROFILE.email}.`}
        />

        <div className="contact-grid">
          <RevealBlock className="card contact-info-card">
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: 8 }}>Direct Contact</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: 22 }}>
                I respond quickly to software engineering roles, full-stack consulting, and product
                collaborations.
              </p>

              <div className="contact-channel-list">
                <div className="contact-channel">
                  <div className="contact-channel-left">
                    <div className="contact-channel-icon">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div className="contact-channel-label">Primary Email</div>
                      <a href={`mailto:${PROFILE.email}`} className="contact-channel-value">
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {copied ? (
                      <Check size={16} style={{ color: 'var(--emerald)' }} />
                    ) : (
                      <Copy size={16} />
                    )}
                  </button>
                </div>

                <a href={PROFILE.phoneHref} className="contact-channel">
                  <div className="contact-channel-left">
                    <div className="contact-channel-icon">
                      <Phone size={18} />
                    </div>
                    <div>
                      <div className="contact-channel-label">Phone</div>
                      <div className="contact-channel-value">{PROFILE.phone}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel"
                >
                  <div className="contact-channel-left">
                    <div className="contact-channel-icon">
                      <GitHubIcon size={18} />
                    </div>
                    <div>
                      <div className="contact-channel-label">GitHub</div>
                      <div className="contact-channel-value">@lohanivaibhav4</div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel"
                >
                  <div className="contact-channel-left">
                    <div className="contact-channel-icon">
                      <LinkedInIcon size={18} />
                    </div>
                    <div>
                      <div className="contact-channel-label">LinkedIn</div>
                      <div className="contact-channel-value">in/lohanivaibhav4</div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
                </a>

                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel"
                >
                  <div className="contact-channel-left">
                    <div className="contact-channel-icon">
                      <InstagramIcon size={18} />
                    </div>
                    <div>
                      <div className="contact-channel-label">Instagram</div>
                      <div className="contact-channel-value">@lohanivaibhav.4</div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
                </a>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                fontSize: '0.86rem',
                color: 'var(--text-muted)',
                paddingTop: 14,
                borderTop: '1px solid var(--border)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <MapPin size={15} style={{ color: 'var(--accent)' }} />
                <span>Based in {PROFILE.location}</span>
              </span>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ padding: '7px 13px', fontSize: '0.82rem' }}
              >
                <FileDown size={15} />
                <span>Resume</span>
              </a>
            </div>
          </RevealBlock>

          <RevealBlock className="card contact-form-card" delay={0.08}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: 8 }}>Send a Message</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: 20 }}>
              Compose your message below to open a pre-addressed draft in Gmail to{' '}
              <strong className="mono">{PROFILE.email}</strong>.
            </p>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="contact-name" className="field-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    className="field-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="contact-email" className="field-label">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="field-input"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject" className="field-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Full-Stack Engineering Opportunity"
                  className="field-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  placeholder="Tell me about your team, product, or project..."
                  className="field-textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
                <motion.button
                  type="submit"
                  className="btn btn-primary"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send size={16} />
                  <span>Send Message</span>
                </motion.button>

                {submitted && (
                  <span style={{ fontSize: '0.85rem', color: 'var(--emerald)', fontWeight: 500 }}>
                    Opening Gmail compose...
                  </span>
                )}
              </div>
            </form>
          </RevealBlock>
        </div>
      </div>
    </section>
  )
}
