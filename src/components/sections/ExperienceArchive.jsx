import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const experiences = [
  {
    id: 'EXP-001',
    company: 'Truworth Wellness',
    role: 'Software Engineer',
    period: 'Feb 2023 — Present',
    status: 'ACTIVE',
    systemClass: 'PRODUCTION',
    location: 'Jaipur, India',
    achievements: [
      { code: 'AI-01', text: 'Built automated AI health report parsing & human-in-the-loop verification UI using LLM structured JSON outputs and schema validation, eliminating manual data entry' },
      { code: 'AI-02', text: 'Architected a 6-stage LLM document adjudication engine processing multi-page medical bills, prescriptions, and lab reports into strict JSON outputs for line-item extraction, policy mapping, Rx reconciliation, and duplicate detection' },
      { code: 'SCALE-03', text: 'Spearheaded ordering workflows with scalable Node.js services handling 3M+ requests/day, compressing a 3-hour manual reconciliation into a 90-second checkout' },
      { code: 'UI-04', text: 'Engineered modular Next.js/TypeScript enterprise health-check interfaces collapsing multi-hour scheduling into a 2-minute booking journey while accelerating squad delivery by 25%' },
      { code: 'DATA-05', text: 'Led database re-architecture around query telemetry; deployed Redis caching and indexing to cut P95 latency by 35% and DB CPU utilization by 45%' },
      { code: 'STATE-06', text: 'Standardized TanStack Query, Redux caching, and reusable internal SDKs/API contracts, cutting redundant requests by 60% and accelerating feature timelines by 25%+' },
      { code: 'SEC-07', text: 'Fortified platform security with JWT auth, Redis rate-limiting, IP throttling, and RBAC routes, plus Datadog, Sentry, and ELK observability slashing incident debugging from hours to 5 minutes' },
      { code: 'INT-08', text: 'Integrated 3+ third-party lab systems via REST APIs, webhooks, and NATS async events; optimized multi-stage Docker builds cutting image size by 65% (~6 min saved per deployment)' },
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
      { code: 'MIGR-01', text: 'Orchestrated a cross-functional migration transitioning 1,000+ financial auditors from 20+ legacy tools via a React.js/Node.js portal with schema validation and data integrity checks' },
      { code: 'PERF-02', text: 'Accelerated average dashboard rendering by 2.1s–3.1s (down to 1.3s) by profiling network payloads and leading cross-squad architectural reviews' },
      { code: 'UI-03', text: 'Slashed data-heavy view latency by 31% through a targeted code-splitting strategy that resolved severe client-side execution lags' },
      { code: 'AUTH-04', text: 'Championed identity governance, streamlining enterprise onboarding for 100+ users through secure authentication and RBAC in collaboration with DevOps and Security' },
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

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          style={{
            marginTop: '2.5rem',
            padding: '20px 24px',
            background: '#111114',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: '0.68rem', color: 'rgba(125,226,255,0.8)', letterSpacing: '0.1em', marginBottom: 4 }}>
              EDUCATION // B.TECH CSE
            </div>
            <div className="font-grotesk" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#F5F5F5' }}>
              JECRC University
            </div>
            <div className="font-inter" style={{ fontSize: '0.88rem', color: '#D4C29D' }}>
              Bachelors of Technology in Computer Science Engineering
            </div>
          </div>
          <div className="exp-meta">
            <div className="font-mono" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.72)' }}>
              Jul 2018 — Jun 2022
            </div>
            <div className="font-mono" style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.52)' }}>
              Jaipur, India
            </div>
          </div>
        </motion.div>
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
