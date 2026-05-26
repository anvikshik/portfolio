import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import resumePdf from '../../assets/Anvikshik_Resume.pdf'

const terminalLines = [
  { text: '> initializing profile loader...', delay: 0, color: 'rgba(255,255,255,0.4)' },
  // { text: '> distributed systems engineer profile loaded', delay: 600, color: '#72FFB2' },
  // { text: '> infrastructure optimization specialization verified', delay: 1200, color: '#72FFB2' },
  // { text: '> backend architecture node synchronized', delay: 1800, color: '#72FFB2' },
  { text: '─'.repeat(48), delay: 2400, color: 'rgba(255,255,255,0.1)' },
  { text: '> CONTACT VECTOR', delay: 2700, color: '#D4C29D' },
  { text: '  email: anvikchauhan@gmail.com', delay: 3000, color: '#F5F5F5', link: 'mailto:anvikchauhan@gmail.com' },
  { text: '  linkedin: linkedin.com/in/anvikshik', delay: 3400, color: '#7DE2FF', link: 'https://linkedin.com/in/anvikshik' },
  { text: '  resume: VIEW / DOWNLOAD RESUME', delay: 3750, color: '#72FFB2', link: resumePdf },
  { text: '─'.repeat(48), delay: 3900, color: 'rgba(255,255,255,0.1)' },
  { text: '> STATUS', delay: 4200, color: '#D4C29D' },
  { text: '  availability: OPEN FOR ENGINEERING OPPORTUNITIES', delay: 4600, color: '#72FFB2' },
  // { text: '  clearance: FULLSTACK ENGINEER | OPEN TO NEW BEGINNINGS', delay: 5000, color: 'rgba(255,255,255,0.5)' },
  { text: '  timezone: UTC+05:30 // JAIPUR, INDIA', delay: 5400, color: 'rgba(255,255,255,0.4)' },
  { text: '─'.repeat(48), delay: 5900, color: 'rgba(255,255,255,0.1)' },
  // { text: '> awaiting_connection...', delay: 6200, color: 'rgba(255,255,255,0.3)' },
]

function TerminalLine({ line, started }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!started) return
    const t = setTimeout(() => setVisible(true), line.delay)
    return () => clearTimeout(t)
  }, [started, line.delay])

  if (!visible) return null

  const content = (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="font-mono"
      style={{
        fontSize: '0.75rem',
        lineHeight: '1.8',
        color: line.color,
        letterSpacing: '0.04em',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}
    >
      {line.text}
    </motion.div>
  )

  if (line.link) {
    return (
      <a
        href={line.link}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'block', textDecoration: 'none' }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        {content}
      </a>
    )
  }

  return content
}

export default function ContactTerminal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const [started, setStarted] = useState(false)
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 })

  useEffect(() => {
    if (inView && !started) {
      setStarted(true)
    }
  }, [inView, started])

  return (
    <section
      id="contact"
      className="section-base"
      // style={{ backgroundColor: '#111114' }}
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
        <div ref={headingRef} style={{ marginBottom: '4rem' }}>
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
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,245,0.3)' }}>
              TERMINAL
            </span>
          </motion.h2>
        </div>

        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            maxWidth: 720,
            border: '1px solid rgba(255,255,255,0.08)',
            backgroundColor: '#0A0A0D',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Scanline effect */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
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
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#0D0D11',
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(255,80,80,0.6)' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(255,180,0,0.5)' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(114,255,178,0.5)' }} />
            <span className="font-mono" style={{
              fontSize: '0.6rem',
              // color: 'rgba(255,255,255,0.2)',
              letterSpacing: '0.1em',
              marginLeft: 8,
            }}>
              PROFILE:// ANVIKSHIK PRATP SINGH CHAUHAN
            </span>
          </div>

          {/* Terminal body */}
          <div
            ref={ref}
            style={{ padding: '24px 24px 28px', minHeight: 300, position: 'relative', zIndex: 1 }}
          >
            {terminalLines.map((line, i) => (
              <TerminalLine key={i} line={line} started={started} />
            ))}

            {/* Blinking cursor */}
            {/* {started && (
              <div className="font-mono flex items-center gap-1" style={{
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.4)',
                marginTop: 4,
              }}>
                <span>{'>'}</span>
                <div className="terminal-cursor" />
              </div>
            )} */}
          </div>
        </motion.div>

        {/* Bottom coordinate */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex items-center gap-4"
        >
          <span className="text-mono-label">SOFTWARE ENGINEER // FRONTEND-BACKEND-INFRA</span>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(255,255,255,0.06), transparent)' }} />
          <span className="text-mono-label">© 2026 ANVIKSHIK PRATAP SINGH CHAUHAN</span>
        </motion.div>
      </div>
    </section>
  )
}
