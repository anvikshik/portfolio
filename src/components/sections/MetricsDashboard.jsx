import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useInViewCountUp } from '../../hooks/useCountUp'

const metrics = [
  {
    value: 250,
    suffix: '+',
    unit: 'RPS',
    label: 'Concurrent Throughput',
    description: 'Sustained requests per second across distributed microservices',
    color: '#7DE2FF',
    accent: 'rgba(125,226,255,0.12)',
    borderGlow: 'rgba(125,226,255,0.3)',
    id: 'concurrent-rps',
  },
  {
    value: 35,
    suffix: '%',
    unit: 'REDUCTION',
    label: 'P95 Latency',
    description: 'Tail latency optimization through query restructuring and caching',
    color: '#72FFB2',
    accent: 'rgba(114,255,178,0.12)',
    borderGlow: 'rgba(114,255,178,0.3)',
    id: 'p95-latency',
  },
  {
    value: 45,
    suffix: '%',
    unit: 'REDUCTION',
    label: 'DB CPU Usage',
    description: 'Database CPU reduction via index optimization and connection pooling',
    color: '#D4C29D',
    accent: 'rgba(212,194,157,0.12)',
    borderGlow: 'rgba(212,194,157,0.3)',
    id: 'db-cpu',
  },
  {
    value: 65,
    suffix: '%',
    unit: 'REDUCTION',
    label: 'Docker Image Size',
    description: 'Container footprint reduction via multi-stage builds and layer optimization',
    color: '#B58CFF',
    accent: 'rgba(181,140,255,0.12)',
    borderGlow: 'rgba(181,140,255,0.3)',
    id: 'docker-size',
  },
]

function MetricCard({ metric, index }) {
  const { count, ref } = useInViewCountUp(metric.value, 1800)

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1, y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.15,
      }
    }
  }

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      id={metric.id}
      className="metric-card-accent sweep-highlight"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '28px 24px',
        background: '#111114',
        border: '1px solid rgba(255,255,255,0.06)',
        '--accent-gradient': `linear-gradient(90deg, transparent, ${metric.color}, transparent)`,
      }}
      whileHover={{
        boxShadow: `0 0 30px ${metric.accent}, inset 0 0 30px rgba(0,0,0,0.5)`,
        borderColor: 'rgba(255,255,255,0.12)',
        transition: { duration: 0.3 }
      }}
    >
      {/* HUD corner brackets */}
      <div style={{
        position: 'absolute', top: 8, left: 8, width: 10, height: 10,
        borderTop: `1px solid ${metric.color}40`,
        borderLeft: `1px solid ${metric.color}40`,
      }} />
      <div style={{
        position: 'absolute', bottom: 8, right: 8, width: 10, height: 10,
        borderBottom: `1px solid ${metric.color}40`,
        borderRight: `1px solid ${metric.color}40`,
      }} />

      {/* Mini spark line SVG */}
      <svg
        style={{
          position: 'absolute', bottom: 0, right: 0,
          opacity: 0.12, width: 120, height: 60,
        }}
        viewBox="0 0 120 60"
        preserveAspectRatio="none"
      >
        <polyline
          points="0,60 20,45 40,50 60,30 80,35 100,15 120,20"
          fill="none"
          stroke={metric.color}
          strokeWidth={1.5}
        />
        <polyline
          points="0,60 20,45 40,50 60,30 80,35 100,15 120,20 120,60"
          fill={metric.color}
          opacity={0.08}
        />
      </svg>

      {/* Top label */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <span className="text-mono-label" style={{ fontSize: '0.58rem' }}>
          {metric.id.toUpperCase()}
        </span>
        <div style={{
          width: 6, height: 6, borderRadius: '50%',
          backgroundColor: metric.color,
          boxShadow: `0 0 8px ${metric.color}`,
          animation: 'status-pulse 2s ease-in-out infinite',
        }} />
      </div>

      {/* Counter */}
      <div style={{ marginBottom: '0.5rem' }}>
        <span
          className="font-grotesk"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: metric.color,
            textShadow: `0 0 30px ${metric.color}60`,
          }}
        >
          {count}
        </span>
        <span
          className="font-grotesk"
          style={{
            fontSize: '1.8rem',
            fontWeight: 700,
            color: metric.color,
            opacity: 0.8,
          }}
        >
          {metric.suffix}
        </span>
      </div>

      {/* Unit */}
      <div className="font-mono" style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: metric.color, opacity: 0.6, marginBottom: '0.75rem' }}>
        {metric.unit}
      </div>

      {/* Label */}
      <div className="font-grotesk" style={{ fontSize: '0.85rem', fontWeight: 600, color: '#F5F5F5', letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>
        {metric.label}
      </div>

      {/* Description */}
      <p className="font-inter" style={{
        fontSize: '0.72rem',
        lineHeight: '1.5',
        color: 'rgba(255,255,255,0.4)',
      }}>
        {metric.description}
      </p>

      {/* Bottom bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${metric.color}30, transparent)`,
      }} />
    </motion.div>
  )
}

export default function MetricsDashboard() {
  const headingRef = useRef(null)
  const inView = useInView(headingRef, { once: true, amount: 0.3 })

  return (
    <section
      id="metrics"
      className="section-base"
      style={{ backgroundColor: '#09090B' }}
    >
      <div className="section-divider" />

      <div className="site-container">
        {/* Section header */}
        <div ref={headingRef} style={{ marginBottom: '4rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label"
            style={{ marginBottom: '1rem' }}
          >
            PERFORMANCE TELEMETRY
          </motion.div>

          <div
            style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}
          >
            <h2
              className="font-grotesk"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#F5F5F5',
                lineHeight: 1,
              }}
            >
              SYSTEM<br />
              <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,245,0.3)' }}>
                METRICS
              </span>
            </h2>
            <span className="font-mono" style={{
              fontSize: '0.6rem',
              color: 'rgba(255,255,255,0.2)',
              letterSpacing: '0.1em',
              display: 'none',
            }}>
              PRODUCTION // VERIFIED
            </span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="metrics-grid">
          {metrics.map((metric, i) => (
            <MetricCard key={metric.id} metric={metric} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
