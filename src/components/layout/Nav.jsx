import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'METRICS', id: 'metrics' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'STACK', id: 'stack' },
  { label: 'SYSTEMS', id: 'systems' },
  { label: 'CONTACT', id: 'contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [time, setTime] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ['hero', ...navLinks.map((l) => l.id)]
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id === 'hero' ? '' : id)
          }
        },
        { rootMargin: '-35% 0px -55% 0px' }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((obs) => obs.disconnect())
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

  return (
    <>
      <motion.nav
        aria-label="Primary Navigation"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          padding: '0.85rem 0',
          background: scrolled ? 'rgba(9,9,11,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          transition: 'background 0.3s, backdrop-filter 0.3s',
        }}
      >
        <div className="site-container" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Left: Identity */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', textDecoration: 'none' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: 6, height: 6, borderRadius: '50%', backgroundColor: '#72FFB2',
                animation: 'status-pulse 2s ease-in-out infinite',
              }} />
              <span className="text-mono-label" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.75)' }}>
                SYS:ONLINE
              </span>
            </div>
            <div style={{ width: 1, height: 14, backgroundColor: 'rgba(255,255,255,0.12)' }} />
            <span className="font-mono" style={{ fontSize: '0.75rem', color: '#D4C29D', letterSpacing: '0.08em' }}>
              APSC-001
            </span>
          </a>

          {/* Desktop nav inline */}
          <div className="nav-links-md">
            {navLinks.map((item) => {
              const isActive = activeId === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="font-mono"
                  style={{
                    color: isActive ? '#D4C29D' : 'rgba(255,255,255,0.65)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.1em',
                    background: 'none',
                    border: 'none',
                    borderBottom: isActive ? '1px solid #D4C29D' : '1px solid transparent',
                    paddingBottom: '2px',
                    cursor: 'pointer',
                    transition: 'color 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#F5F5F5' }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.65)' }}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Right: Telemetry (desktop) + Mobile hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="nav-telemetry">
              <span className="font-mono" style={{ fontSize: '0.7rem', color: '#72FFB2', letterSpacing: '0.08em' }}>
                OPEN TO WORK
              </span>
              <div style={{ width: 1, height: 14, backgroundColor: 'rgba(255,255,255,0.12)' }} />
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)' }}>
                {time}
              </span>
            </div>

            {/* Hamburger for mobile */}
            <button
              className="nav-hamburger"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: 'none', border: '1px solid rgba(255,255,255,0.18)',
                color: 'rgba(255,255,255,0.8)', padding: '6px 10px',
                fontFamily: 'IBM Plex Mono', fontSize: '0.75rem', cursor: 'pointer',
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
            position: 'fixed', top: '54px', left: 0, right: 0, zIndex: 49,
            backgroundColor: 'rgba(9,9,11,0.98)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            padding: '1.25rem 0',
          }}
        >
          <div className="site-container" style={{
            display: 'flex', flexDirection: 'column', gap: '0.75rem',
          }}>
            {navLinks.map((item) => {
              const isActive = activeId === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  style={{
                    background: 'none', border: 'none',
                    color: isActive ? '#D4C29D' : 'rgba(255,255,255,0.75)', fontSize: '0.8rem',
                    fontFamily: 'IBM Plex Mono', letterSpacing: '0.12em',
                    cursor: 'pointer', textAlign: 'left', padding: '0.6rem 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    width: '100%',
                  }}
                >
                  {item.label}
                </button>
              )
            })}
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
