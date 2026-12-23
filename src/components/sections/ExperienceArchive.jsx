import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const experiences = [
  {
    id: 'EXP-001',
    company: 'Truworth Health Technologies',
    role: 'Software Engineer',
    period: 'Feb 2023 — Present',
    status: 'ACTIVE',
    systemClass: 'PRODUCTION',
    location: 'Jaipur, India',
    achievements: [
      { code: 'MSVC-01', text: 'Architected Node.js microservices handling 250+ concurrent RPS with horizontal scaling' },
      { code: 'CACHE-02', text: 'Reduced P95 latency by 35% via query restructuring, caching layers, and async optimizations' },
      { code: 'SQL-03', text: 'Cut DB CPU usage 45% through index optimization, connection pooling, and read replicas' },
      { code: 'AUTH-04', text: 'Implemented JWT authentication + rate limiting security systems at API gateway level' },
      { code: 'gRPC-05', text: 'Migrated REST to gRPC, achieving 40% reduction in inter-service communication overhead' },
      { code: 'KAFKA-06', text: 'Integrated Kafka event pipelines for async processing with guaranteed message delivery' },
      { code: 'DOCK-07', text: 'Reduced Docker image size by 65% via multi-stage builds and layer optimization' },
      { code: 'CICD-08', text: 'Improved CI/CD pipeline delivery speed via automated testing and parallel build stages' },
    ],
  },
  {
    id: 'EXP-002',
    company: 'Formidium',
    role: 'Software Engineer',
    period: 'Jul 2022 — Jan 2023',
    status: 'ARCHIVED',
    systemClass: 'ENTERPRISE',
    location: 'Jaipur, India',
    achievements: [
      { code: 'MSVC-01', text: 'Built backend microservices for large-scale financial data processing platform' },
      { code: 'MIGR-02', text: 'Replaced 20+ legacy monolithic systems with modular, maintainable microservice architecture' },
      { code: 'PERF-03', text: 'Reduced dashboard load time from 4.2s to 2.9s — 31% improvement in user-facing performance' },
      { code: 'AUTH-04', text: 'Implemented OAuth 2.0 + RBAC systems for enterprise multi-tenant access control' },
      { code: 'REFACT-05', text: 'Modernized backend architecture from Express.js monolith to service-oriented architecture' },
    ],
  },
]

function ExperienceEntry({ exp, index }) {
  const [expanded, setExpanded] = useState(true)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.2 }}
      style={{ position: 'relative', paddingLeft: 32 }}
    >
      {/* Timeline dot */}
      <div style={{
        position: 'absolute', left: 0, top: 4,
        width: 10, height: 10,
        border: `1px solid ${exp.status === 'ACTIVE' ? '#72FFB2' : 'rgba(255,255,255,0.2)'}`,
        borderRadius: '50%',
        backgroundColor: exp.status === 'ACTIVE' ? 'rgba(114,255,178,0.15)' : 'transparent',
      }}>
        {exp.status === 'ACTIVE' && (
          <div style={{
            position: 'absolute', inset: 2, borderRadius: '50%',
            backgroundColor: '#72FFB2',
            animation: 'status-pulse 2s ease-in-out infinite',
          }} />
        )}
      </div>

      {/* Entry card */}
      <div
        style={{
          padding: '24px',
          background: expanded ? 'rgba(255,255,255,0.03)' : '#111114',
          border: '1px solid',
          borderColor: expanded ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.07)',
          transition: 'all 0.35s ease',
          position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Scan overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(0deg, rgba(125,226,255,0.02) 0%, transparent 50%)',
          opacity: expanded ? 1 : 0, transition: 'opacity 0.4s',
          pointerEvents: 'none',
        }} />

        {/* Header row */}
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'flex-start', justifyContent: 'space-between',
          gap: '1rem', marginBottom: '1rem',
        }}>
          <div>
            {/* Mission ID + status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span className="font-mono" style={{
                fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.6)',
              }}>
                EXPERIENCE LOG // {exp.id}
              </span>
              <span style={{
                fontFamily: 'IBM Plex Mono', fontSize: '0.68rem',
                padding: '2px 8px',
                border: `1px solid ${exp.status === 'ACTIVE' ? 'rgba(114,255,178,0.4)' : 'rgba(255,255,255,0.2)'}`,
                color: exp.status === 'ACTIVE' ? '#72FFB2' : 'rgba(255,255,255,0.65)',
                letterSpacing: '0.1em',
              }}>
                {exp.status}
              </span>
            </div>

            {/* Company */}
            <h3 className="font-grotesk" style={{
              fontSize: 'clamp(1.25rem, 2.5vw, 1.8rem)',
              fontWeight: 700, letterSpacing: '-0.02em',
              color: '#F5F5F5', lineHeight: 1.15, marginBottom: 4,
            }}>
              {exp.company}
            </h3>
            <p className="font-inter" style={{ fontSize: '0.9rem', color: '#D4C29D', letterSpacing: '0.02em' }}>
              {exp.role}
            </p>
          </div>

          {/* Meta right */}
          <div className="exp-meta">
            <div className="font-mono" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.72)', letterSpacing: '0.05em', marginBottom: 4 }}>
              {exp.period}
            </div>
            <div className="font-mono" style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.52)', letterSpacing: '0.08em', marginBottom: 2 }}>
              CLASS: {exp.systemClass}
            </div>
            <div className="font-mono" style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.52)', letterSpacing: '0.08em' }}>
              {exp.location}
            </div>
          </div>
        </div>

        {/* Separator */}
        <div style={{
          height: 1,
          background: 'linear-gradient(90deg, rgba(255,255,255,0.08), transparent)',
          marginBottom: expanded ? 20 : 0,
        }} />

        {/* Expandable log entries */}
        <motion.div
          initial={false}
          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ overflow: 'hidden' }}
        >
          <div style={{ paddingTop: 4 }}>
            {exp.achievements.map((item, i) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: expanded ? 1 : 0, x: expanded ? 0 : -10 }}
                transition={{ delay: expanded ? i * 0.03 : 0, duration: 0.35 }}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', marginBottom: '0.85rem' }}
              >
                <span className="font-mono" style={{
                  fontSize: '0.68rem', color: 'rgba(125,226,255,0.8)',
                  letterSpacing: '0.06em', paddingTop: 3,
                  minWidth: 74, flexShrink: 0,
                }}>
                  [{item.code}]
                </span>
                <span className="font-inter" style={{
                  fontSize: '0.88rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6,
                }}>
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Dedicated accessible expand toggle */}
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            marginTop: '1rem', width: '100%',
            background: 'none', border: 'none', padding: '4px 0',
            cursor: 'pointer',
          }}
        >
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          <span className="font-mono" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.1em' }}>
            {expanded ? 'COLLAPSE LOG ↑' : `VIEW ${exp.achievements.length} ENTRIES ↓`}
          </span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
        </button>
      </div>
    </motion.div>
  )
}

export default function ExperienceArchive() {
  const headingRef = useRef(null)
  const inView = useInView(headingRef, { once: true, amount: 0.3 })

  return (
    <section
      id="experience"
      className="section-base"
      style={{ backgroundColor: '#09090B' }}
    >
      <div className="section-divider" />

      <div className="site-container">
        {/* Header */}
        <div ref={headingRef} style={{ marginBottom: '3.25rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label"
            style={{ marginBottom: '1rem' }}
          >
            EXPERIENCE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="font-grotesk"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 700, letterSpacing: '-0.03em',
              color: '#F5F5F5', lineHeight: 1, marginBottom: '0.75rem',
            }}
          >
            EXPERIENCE<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,245,0.38)' }}>
              LOGS
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="font-mono"
            style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.1em' }}
          >
            PRODUCTION // ENGINEERING RECORDS
          </motion.p>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical progress line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute', left: 4, top: 0, bottom: 0, width: 1,
              background: 'linear-gradient(to bottom, rgba(212,194,157,0.4), rgba(212,194,157,0.1), transparent)',
              transformOrigin: 'top',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {experiences.map((exp, i) => (
              <ExperienceEntry key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .exp-meta {
          text-align: left;
          min-width: 140px;
        }
        @media (min-width: 640px) {
          .exp-meta {
            text-align: right;
          }
        }
      `}</style>
    </section>
  )
}
