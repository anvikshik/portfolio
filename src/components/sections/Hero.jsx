import { useRef } from 'react'
import { motion } from 'framer-motion'
import OrbitalSystem from '../orbital/OrbitalSystem'

const heroWords = ['ANVIKSHIK']

export default function Hero() {
  const ref = useRef(null)

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } }
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 48, skewY: 2 },
    visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#09090B',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }}
    >
      {/* Subtle scanlines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)',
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
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}
            >
              <div className="section-label"><span>PROFILE</span></div>
              <span className="font-mono" style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.55)' }}>
                // 4+ YRS EXP
              </span>
            </motion.div>

            {/* Hero heading */}
            <motion.div variants={containerVariants} initial="hidden" animate="visible"
              style={{ marginBottom: '1.5rem' }}>
              {heroWords.map((word) => (
                <motion.div key={word} variants={wordVariants} style={{ overflow: 'hidden' }}>
                  <h1
                    className="text-display-1 font-grotesk chroma-text"
                    style={{
                      display: 'block',
                      color: '#F5F5F5',
                    }}
                  >
                    {word}
                  </h1>
                </motion.div>
              ))}
            </motion.div>

            {/* Separator + role */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible"
              transition={{ delay: 0.45 }}>
              <div style={{
                width: '100%', height: 1, marginBottom: '1.25rem',
                background: 'linear-gradient(90deg, rgba(212,194,157,0.45), transparent)',
              }} />
              <p className="font-mono" style={{
                fontSize: '0.8rem', letterSpacing: '0.12em',
                color: '#D4C29D', marginBottom: '1rem', textTransform: 'uppercase',
              }}>
                Full Stack / Backend &amp; AI Systems Engineer
              </p>
            </motion.div>

            {/* Positioning summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="font-inter"
              style={{
                fontSize: '0.98rem', lineHeight: 1.7,
                color: 'rgba(255,255,255,0.74)',
                maxWidth: 520, marginBottom: '1.5rem',
              }}
            >
              4+ years building healthcare and financial platforms — from scalable Node.js &amp; gRPC microservices (3M+ req/day) and Next.js/TypeScript interfaces to multi-stage LLM document pipelines.
            </motion.p>

            {/* Tag pills */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}
            >
              {['DISTRIBUTED SYSTEMS', 'AI / LLM PIPELINES', 'FULL STACK', 'CLOUD & OBSERVABILITY'].map((tag) => (
                <span key={tag} className="font-mono" style={{
                  fontSize: '0.68rem', letterSpacing: '0.1em',
                  padding: '5px 10px',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: 'rgba(255,255,255,0.68)',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                }}>
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.7 }}
              style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                style={{
                  display: 'inline-block',
                  textDecoration: 'none',
                  padding: '12px 26px',
                  background: 'rgba(212,194,157,0.14)',
                  border: '1px solid rgba(212,194,157,0.55)',
                  color: '#D4C29D',
                  fontFamily: 'IBM Plex Mono', fontSize: '0.78rem',
                  letterSpacing: '0.1em', cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(212,194,157,0.24)'
                  e.currentTarget.style.borderColor = 'rgba(212,194,157,0.85)'
                  e.currentTarget.style.color = '#EFE4CE'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(212,194,157,0.14)'
                  e.currentTarget.style.borderColor = 'rgba(212,194,157,0.55)'
                  e.currentTarget.style.color = '#D4C29D'
                }}
              >
                GET IN TOUCH
              </a>
            </motion.div>
          </div>

          {/* ─── RIGHT: Orbital System ─── */}
          <motion.div
            className="orbital-panel"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <OrbitalSystem />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator (desktop) */}
      <motion.div
        className="orbital-panel"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: 'absolute', bottom: '1.5rem', left: '50%',
          transform: 'translateX(-50%)',
          flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          minHeight: 'auto',
          zIndex: 4,
        }}
      >
        <span className="text-mono-label" style={{ fontSize: '0.68rem' }}>SCROLL</span>
        <div style={{
          width: 1, height: 32,
          background: 'linear-gradient(to bottom, rgba(212,194,157,0.5), transparent)',
        }} />
      </motion.div>
    </section>
  )
}
