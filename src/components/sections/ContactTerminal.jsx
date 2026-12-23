import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import fullstackResumePdf from '../../assets/Anvikshik_Fullstack.pdf'
import aiResumePdf from '../../assets/Anvikshik-AI.pdf'

const EMAIL = 'anvikchauhan@gmail.com'

const terminalLines = [
  { text: '> initializing contact_node...', delay: 0, color: 'rgba(255,255,255,0.62)' },
  { text: '─'.repeat(48), delay: 120, color: 'rgba(255,255,255,0.14)' },
  { text: '> CONTACT VECTOR', delay: 220, color: '#D4C29D' },
  { text: `  email: ${EMAIL}`, delay: 320, color: '#F5F5F5', link: `mailto:${EMAIL}`, copyValue: EMAIL },
  { text: '  github: github.com/anvikshik', delay: 420, color: '#B58CFF', link: 'https://github.com/anvikshik' },
  { text: '  linkedin: linkedin.com/in/anvikshik', delay: 520, color: '#7DE2FF', link: 'https://linkedin.com/in/anvikshik' },
  { text: '  resume_fullstack: VIEW / DOWNLOAD (FULLSTACK)', delay: 620, color: '#72FFB2', link: fullstackResumePdf },
  { text: '  resume_ai: VIEW / DOWNLOAD (AI & BACKEND)', delay: 700, color: '#72FFB2', link: aiResumePdf },
  { text: '─'.repeat(48), delay: 780, color: 'rgba(255,255,255,0.14)' },
  { text: '> STATUS', delay: 840, color: '#D4C29D' },
  { text: '  availability: OPEN FOR ENGINEERING OPPORTUNITIES', delay: 920, color: '#72FFB2' },
  { text: '  timezone: UTC+05:30 // JAIPUR, INDIA', delay: 1000, color: 'rgba(255,255,255,0.68)' },
  { text: '─'.repeat(48), delay: 1080, color: 'rgba(255,255,255,0.14)' },
]

function TerminalLine({ line, started }) {
  const [visible, setVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!started) return
    const t = setTimeout(() => setVisible(true), line.delay)
    return () => clearTimeout(t)
  }, [started, line.delay])

  if (!visible) return null

  const handleCopy = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(line.copyValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  const lineStyle = {
    fontSize: '0.84rem',
    lineHeight: 1.9,
    color: line.color,
    letterSpacing: '0.03em',
    wordBreak: 'break-word',
  }

  if (line.link) {
    return (
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}
      >
        <a
          href={line.link}
          target={line.link.startsWith('mailto:') ? undefined : '_blank'}
          rel={line.link.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          className="font-mono"
          style={{ ...lineStyle, textDecoration: 'none', transition: 'opacity 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          {line.text}
        </a>

        {line.copyValue && (
          <button
            type="button"
            onClick={handleCopy}
            className="font-mono"
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.08em',
              padding: '2px 8px',
              border: `1px solid ${copied ? '#72FFB2' : 'rgba(255,255,255,0.2)'}`,
              backgroundColor: copied ? 'rgba(114,255,178,0.1)' : 'rgba(255,255,255,0.03)',
              color: copied ? '#72FFB2' : 'rgba(255,255,255,0.75)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {copied ? 'COPIED ✓' : 'COPY'}
          </button>
        )}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className="font-mono"
      style={lineStyle}
    >
      {line.text}
    </motion.div>
  )
}

export default function ContactTerminal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 })

  return (
    <section
      id="contact"
      className="section-base"
    >
      <div className="section-divider" />

      {/* Background glow */}
      <div style={{
        position: 'absolute',
        bottom: 0, right: '10%',
        width: 500, height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(114,255,178,0.04) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div className="site-container">
        <div ref={headingRef} style={{ marginBottom: '3.25rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={headingInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label"
            style={{ marginBottom: '1rem' }}
          >
            COMMUNICATION NODE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="font-grotesk"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: '#F5F5F5',
              lineHeight: 1,
            }}
          >
            CONTACT<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,245,0.38)' }}>
              TERMINAL
            </span>
          </motion.h2>
        </div>

        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            maxWidth: 740,
            border: '1px solid rgba(255,255,255,0.1)',
            backgroundColor: '#0A0A0D',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle scanline effect */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)',
            pointerEvents: 'none',
            zIndex: 5,
          }} />

          {/* Top glow line */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(114,255,178,0.5), transparent)',
          }} />

          {/* Terminal header bar */}
          <div style={{
            padding: '12px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#0D0D11',
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(255,80,80,0.7)' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(255,180,0,0.65)' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(114,255,178,0.65)' }} />
            <span className="font-mono" style={{
              fontSize: '0.7rem',
              color: 'rgba(255,255,255,0.65)',
              letterSpacing: '0.08em',
              marginLeft: 8,
            }}>
              PROFILE:// ANVIKSHIK PRATAP SINGH CHAUHAN
            </span>
          </div>

          {/* Terminal body */}
          <div
            ref={ref}
            style={{ padding: '24px 24px 28px', minHeight: 300, position: 'relative', zIndex: 1 }}
          >
            {terminalLines.map((line, i) => (
              <TerminalLine key={i} line={line} started={inView} />
            ))}

            {/* Blinking cursor */}
            {inView && (
              <div className="font-mono" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.84rem',
                color: 'rgba(255,255,255,0.65)',
                marginTop: 6,
              }}>
                <span>{'>'}</span>
                <div className="terminal-cursor" />
              </div>
            )}
          </div>
        </motion.div>

        {/* Bottom coordinate */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ marginTop: '3rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}
        >
          <span className="text-mono-label">SOFTWARE ENGINEER // FRONTEND-BACKEND-INFRA</span>
          <div style={{ flex: 1, minWidth: 40, height: 1, background: 'linear-gradient(90deg, rgba(255,255,255,0.1), transparent)' }} />
          <span className="text-mono-label">© 2026 ANVIKSHIK PRATAP SINGH CHAUHAN</span>
        </motion.div>
      </div>
    </section>
  )
}
