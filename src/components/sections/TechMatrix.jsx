import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const techNodes = [
  { id: 'nodejs',     label: 'Node.js',     category: 'RUNTIME',  color: '#72FFB2' },
  { id: 'javascript', label: 'JavaScript',  category: 'RUNTIME',  color: '#72FFB2' },
  { id: 'typescript', label: 'TypeScript',  category: 'RUNTIME',  color: '#7DE2FF' },
  { id: 'express',    label: 'Express.js',  category: 'RUNTIME',  color: '#7DE2FF' },
  { id: 'postgresql', label: 'PostgreSQL',  category: 'DATA',     color: '#7DE2FF' },
  { id: 'sql',        label: 'SQL',         category: 'DATA',     color: '#7DE2FF' },
  { id: 'redis',      label: 'Redis',       category: 'DATA',     color: '#D4C29D' },
  { id: 'mongodb',    label: 'MongoDB',     category: 'DATA',     color: '#72FFB2' },
  { id: 'microservices', label: 'Microservices', category: 'INFRA', color: '#B58CFF' },
  { id: 'grpc',       label: 'gRPC',        category: 'INFRA',    color: '#B58CFF' },
  { id: 'restapi',    label: 'REST APIs',   category: 'INFRA',    color: '#72FFB2' },
  { id: 'kafka',      label: 'Kafka',       category: 'INFRA',    color: '#B58CFF' },
  { id: 'docker',     label: 'Docker',      category: 'INFRA',    color: '#7DE2FF' },
  { id: 'aws',        label: 'AWS (EC2, S3, RDS, Lambda)', category: 'INFRA', color: '#D4C29D' },
  { id: 'react',      label: 'React',       category: 'FRONTEND', color: '#7DE2FF' },
  { id: 'nextjs',     label: 'Next.js',     category: 'FRONTEND', color: '#F5F5F5' },
  { id: 'redux',      label: 'Redux',       category: 'FRONTEND', color: '#B58CFF' },
  { id: 'tailwind',   label: 'Tailwind CSS', category: 'FRONTEND', color: '#72FFB2' },
  { id: 'cicd',       label: 'CI/CD',       category: 'DEVOPS',   color: '#72FFB2' },
  { id: 'githubactions', label: 'GitHub Actions', category: 'DEVOPS', color: '#7DE2FF' },
  { id: 'git',        label: 'Git / Version Control', category: 'DEVOPS', color: '#D4C29D' },
  { id: 'linux',      label: 'Linux Systems', category: 'DEVOPS',   color: '#B58CFF' },
]

const categoryColors = {
  RUNTIME: '#72FFB2', DATA: '#7DE2FF',
  INFRA: '#D4C29D', FRONTEND: '#B58CFF', DEVOPS: '#72FFB2',
}

export default function TechMatrix() {
  const headingRef = useRef(null)
  const inView = useInView(headingRef, { once: true, amount: 0.3 })

  return (
    <section
      id="stack"
      className="section-base"
      style={{ backgroundColor: '#111114' }}
    >
      <div className="section-divider" />

      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        pointerEvents: 'none',
      }} />

      <div className="site-container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div ref={headingRef} style={{ marginBottom: '3rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label"
            style={{ marginBottom: '1rem' }}
          >
            INFRASTRUCTURE MATRIX
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="font-grotesk"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 700, letterSpacing: '-0.03em',
                color: '#F5F5F5', lineHeight: 1,
              }}
            >
              TECH<br />
              <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,245,0.3)' }}>
                STACK
              </span>
            </motion.h2>

            {/* Legend */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}
            >
              {Object.entries(categoryColors).map(([cat, color]) => (
                <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: color }} />
                  <span className="font-mono" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
                    {cat}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Matrix Grid Layout */}
        <div className="tech-matrix-grid">
          {Object.keys(categoryColors).map((cat, i) => {
            const nodes = techNodes.filter((n) => n.category === cat)
            const color = categoryColors[cat]
            return (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="hud-border"
                style={{
                  backgroundColor: '#0D0D11',
                  border: '1px solid rgba(255,255,255,0.04)',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    paddingBottom: '0.5rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.65rem',
                      color: color,
                      letterSpacing: '0.12em',
                      fontWeight: 600,
                    }}
                  >
                    {cat}
                  </span>
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.2)' }}
                  >
                    SYS.NODE // 0{nodes.length}
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {nodes.map((node) => (
                    <div
                      key={node.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '6px 12px',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backgroundColor: 'rgba(255,255,255,0.02)',
                        transition: 'all 0.2s ease-in-out',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = color
                        e.currentTarget.style.backgroundColor = color + '05'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                        e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)'
                      }}
                    >
                      <div
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: '50%',
                          backgroundColor: node.color,
                          boxShadow: `0 0 6px ${node.color}`,
                        }}
                      />
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.65rem',
                          color: '#F5F5F5',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {node.label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <style>{`
        .tech-matrix-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        @media (min-width: 640px) {
          .tech-matrix-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .tech-matrix-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  )
}
