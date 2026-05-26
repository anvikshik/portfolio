import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 })
  const [time, setTime] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      setMouseCoords({
        x: (e.clientX / window.innerWidth * 100).toFixed(1),
        y: (e.clientY / window.innerHeight * 100).toFixed(1),
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(now.toISOString().slice(11, 19) + 'Z')
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const navLinks = [
    { label: 'METRICS', id: 'metrics' },
    { label: 'EXPERIENCE', id: 'experience' },
    { label: 'STACK', id: 'stack' },
    // { label: 'SYSTEMS', id: 'systems' },
    { label: 'CONTACT', id: 'contact' },
  ]

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          padding: '0.75rem 0',
          background: scrolled ? 'rgba(9,9,11,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.04)' : 'none',
          transition: 'background 0.4s, backdrop-filter 0.4s',
        }}
      >
        <div className="site-container" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Left: Identity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: 6, height: 6, borderRadius: '50%', backgroundColor: '#72FFB2',
                animation: 'status-pulse 2s ease-in-out infinite',
              }} />
              <span className="text-mono-label" style={{ fontSize: '0.6rem' }}>SYS:ONLINE</span>
            </div>
            <div style={{ width: 1, height: 14, backgroundColor: 'rgba(255,255,255,0.08)' }} />
            <span className="font-mono" style={{ fontSize: '0.7rem', color: '#D4C29D', letterSpacing: '0.08em' }}>
              APSC-001
            </span>
          </div>

          {/* Desktop nav inline (for ≥768px, display controlled by style block) */}
          <nav className="nav-links-md">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-mono-label"
                style={{
                  color: 'rgba(255,255,255,0.4)', fontSize: '0.6rem',
                  background: 'none', border: 'none', cursor: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.9)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Telemetry (desktop) + Mobile hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="nav-telemetry">
              <span className="text-mono-label" style={{ fontSize: '0.55rem' }}>
                {`X:${mouseCoords.x} Y:${mouseCoords.y}`}
              </span>
              <div style={{ width: 1, height: 14, backgroundColor: 'rgba(255,255,255,0.08)' }} />
              <span className="font-mono" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)' }}>
                {time}
              </span>
            </div>

            {/* Hamburger for mobile */}
            <button
              className="nav-hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: 'none', border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.6)', padding: '4px 8px',
                fontFamily: 'IBM Plex Mono', fontSize: '0.6rem', cursor: 'pointer',
                letterSpacing: '0.1em',
              }}
            >
              {menuOpen ? '✕' : '≡'}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'fixed', top: '52px', left: 0, right: 0, zIndex: 49,
            backgroundColor: 'rgba(9,9,11,0.98)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            padding: '1.25rem 0',
          }}
        >
          <div className="site-container" style={{
            display: 'flex', flexDirection: 'column', gap: '1rem',
          }}>
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  background: 'none', border: 'none',
                  color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem',
                  fontFamily: 'IBM Plex Mono', letterSpacing: '0.12em',
                  cursor: 'pointer', textAlign: 'left', padding: '0.5rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  width: '100%',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Responsive nav CSS */}
      <style>{`
        .nav-links-md {
          display: none;
          align-items: center;
          gap: 2rem;
        }
        .nav-hamburger {
          display: flex;
        }
        .nav-telemetry {
          display: none;
          align-items: center;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .nav-links-md {
            display: flex;
          }
          .nav-hamburger {
            display: none;
          }
        }
        @media (min-width: 1024px) {
          .nav-telemetry {
            display: flex;
          }
        }
      `}</style>
    </>
  )
}
