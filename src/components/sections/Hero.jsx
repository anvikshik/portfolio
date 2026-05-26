import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import OrbitalSystem from '../orbital/OrbitalSystem'
import resumePdf from '../../assets/Anvikshik_Resume.pdf'

const heroWords = ['ANVIKSHIK']

export default function Hero() {
  const ref = useRef(null)

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 60, skewY: 3 },
    visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        backgroundColor: '#09090B',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }}
    >
      {/* Scanlines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)',
      }} />

      {/* Atmospheric glows */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '20%', right: '10%',
          width: 800, height: 800, borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(125,226,255,0.05) 0%, transparent 65%)',
          filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', left: '5%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(181,140,255,0.04) 0%, transparent 65%)',
          filter: 'blur(10px)',
        }} />
      </div>

      {/* Main layout */}
      <div className="site-container" style={{ position: 'relative', zIndex: 3 }}>
        <div className="hero-grid">

          {/* ─── LEFT: Typography ─── */}
          <div style={{ position: 'relative' }}>

            {/* System label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}
            >
              <div className="section-label"><span>PROFILE</span></div>
              <span className="font-mono" style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.42)' }}>
                // v1.0.0
              </span>
            </motion.div>

            {/* Hero words */}
            <motion.div variants={containerVariants} initial="hidden" animate="visible"
              style={{ marginBottom: '2rem' }}>
              {heroWords.map((word, i) => (
                <motion.div key={word} variants={wordVariants} style={{ overflow: 'hidden' }}>
                  <div
                    className="text-display-1 font-grotesk chroma-text"
                    style={{
                      display: 'block',
                      WebkitTextStroke: i === 1 ? '1px rgba(245,245,245,0.3)' : 'none',
                      color: i === 1 ? 'transparent' : '#F5F5F5',
                    }}
                  >
                    {word}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Separator + role */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible"
              transition={{ delay: 0.6 }}>
              <div style={{
                width: '100%', height: 1, marginBottom: '1.25rem',
                background: 'linear-gradient(90deg, rgba(212,194,157,0.4), transparent)',
              }} />
              <p className="font-mono" style={{
                fontSize: '0.7rem', letterSpacing: '0.14em',
                color: '#D4C29D', marginBottom: '0.75rem', textTransform: 'uppercase',
              }}>
                Full Stack Engineer / Backend Systems Engineer
              </p>
            </motion.div>

            {/* Tag pills */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}
            >
              {['DISTRIBUTED SYSTEMS', 'SYSTEM DESIGN', 'MICROSERVICES', 'CLOUD'].map((tag) => (
                <span key={tag} className="font-mono" style={{
                  fontSize: '0.55rem', letterSpacing: '0.12em',
                  padding: '3px 8px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.4)',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                }}>
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Description */}
            {/* <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="font-inter"
              style={{
                fontSize: '0.9rem', lineHeight: '1.7',
                color: 'rgba(255,255,255,0.5)',
                maxWidth: 440, marginBottom: '2.5rem',
              }}
            >
              Fullstack &amp; backend engineer building scalable, reliable systems for healthcare and enterprise platforms.
            </motion.p> */}

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}
            >
              {[
                { label: 'INITIATE CONTACT', target: 'contact', primary: true },
                { label: 'VIEW RESUME', target: 'resume', primary: false },
              ].map(({ label, target, primary }) => {
                const isResume = target === 'resume'
                return (
                  <a
                    key={label}
                    href={isResume ? resumePdf : undefined}
                    target={isResume ? '_blank' : undefined}
                    rel={isResume ? 'noopener noreferrer' : undefined}
                    onClick={!isResume ? () => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' }) : undefined}
                    style={{
                      display: 'inline-block',
                      textDecoration: 'none',
                      padding: '10px 24px',
                      background: primary ? 'rgba(212,194,157,0.1)' : 'transparent',
                      border: primary ? '1px solid rgba(212,194,157,0.4)' : '1px solid rgba(255,255,255,0.1)',
                      color: primary ? '#D4C29D' : 'rgba(255,255,255,0.5)',
                      fontFamily: 'IBM Plex Mono', fontSize: '0.7rem',
                      letterSpacing: '0.1em', cursor: 'none',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = primary ? 'rgba(212,194,157,0.2)' : 'rgba(255,255,255,0.04)'
                      e.currentTarget.style.borderColor = primary ? 'rgba(212,194,157,0.7)' : 'rgba(255,255,255,0.25)'
                      e.currentTarget.style.color = primary ? '#D4C29D' : 'rgba(255,255,255,0.8)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = primary ? 'rgba(212,194,157,0.1)' : 'transparent'
                      e.currentTarget.style.borderColor = primary ? 'rgba(212,194,157,0.4)' : 'rgba(255,255,255,0.1)'
                      e.currentTarget.style.color = primary ? '#D4C29D' : 'rgba(255,255,255,0.5)'
                    }}
                  >
                    {label}
                  </a>
                )
              })}
            </motion.div>

            {/* Coordinate */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
            >
              <span className="text-mono-label">26.915° N, 75.820°E // JAIPUR, INDIA</span>
              <span className="text-mono-label">// UTC+5:30</span>
            </motion.div>
          </div>

          {/* ─── RIGHT: Orbital System ─── */}
          <motion.div
            className="orbital-panel"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <OrbitalSystem />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          zIndex: 4,
        }}
      >
        <span className="text-mono-label">SCROLL</span>
        <div style={{
          width: 1, height: 40,
          background: 'linear-gradient(to bottom, rgba(212,194,157,0.4), transparent)',
          animation: 'float 2s ease-in-out infinite',
        }} />
      </motion.div>
    </section>
  )
}
