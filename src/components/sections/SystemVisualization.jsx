import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const nodes = [
  {
    id: 'client',
    label: 'CLIENT',
    sublabel: 'HTTP/WS',
    color: '#D4C29D',
    x: 50,
    y: 10,
    metrics: ['TLS 1.3', '< 50ms RTT'],
    details: 'Edge-terminated HTTPS & WebSocket clients with compressed payloads and optimistic UI updates.',
    impact: '31% faster dashboard load time (4.2s → 2.9s)',
  },
  {
    id: 'gateway',
    label: 'API GATEWAY',
    sublabel: 'Node.js + Nginx',
    color: '#7DE2FF',
    x: 50,
    y: 35,
    metrics: ['3M+ Req/Day', 'JWT + Rate Limit'],
    details: 'Central ingress handling JWT verification, Redis rate limiting, IP throttling, and request routing across stateless Node.js workers with Datadog/Sentry/ELK observability.',
    impact: '3M+ req/day & 3-hr reconciliation compressed to 90s',
  },
  {
    id: 'kafka',
    label: 'KAFKA / NATS',
    sublabel: 'Event Streaming',
    color: '#B58CFF',
    x: 20,
    y: 56,
    metrics: ['Async Events', '3+ Lab Webhooks'],
    details: 'Decouples heavy async workflows, 3rd-party lab webhooks (booking, sample collection, report updates), and multi-stage LLM document pipelines.',
    impact: 'Eliminates request timeouts on bursty background jobs',
  },
  {
    id: 'grpc1',
    label: 'gRPC SERVICE',
    sublabel: 'Core Domain',
    color: '#72FFB2',
    x: 72,
    y: 52,
    metrics: ['Protobuf', '< 5ms P50'],
    details: 'Strongly-typed internal RPC boundary using HTTP/2 multiplexing and binary Protobuf serialization instead of JSON over REST.',
    impact: '40% reduction in inter-service communication overhead',
  },
  {
    id: 'grpc2',
    label: 'gRPC SERVICE',
    sublabel: 'Health / Data',
    color: '#72FFB2',
    x: 88,
    y: 74,
    metrics: ['Protobuf', 'mTLS'],
    details: 'Isolated domain service for clinical/enterprise records with strict RBAC enforcement and connection-pooled DB access.',
    impact: 'Clean service boundaries replacing 20+ legacy monolith modules',
  },
  {
    id: 'postgres',
    label: 'POSTGRESQL',
    sublabel: 'Primary + Replicas',
    color: '#7DE2FF',
    x: 34,
    y: 84,
    metrics: ['R/W Split', 'Pooled Conns'],
    details: 'Primary-replica topology with composite indexing, query plan tuning, and PgBouncer/pool tuning to offload read-heavy traffic.',
    impact: '45% reduction in database CPU utilization',
  },
  {
    id: 'redis',
    label: 'REDIS',
    sublabel: 'Cache Layer',
    color: '#D4C29D',
    x: 62,
    y: 84,
    metrics: ['< 1ms Hit', 'TTL + LRU'],
    details: 'Read-through caching for hot queries, session state, and distributed rate-limiter counters with deterministic invalidation.',
    impact: '35% reduction in P95 tail latency',
  },
]

const edges = [
  { from: 'client', to: 'gateway', label: 'HTTPS', animated: true, color: '#D4C29D', labelDx: 28, labelDy: 6 },
  { from: 'gateway', to: 'kafka', label: 'PRODUCE', animated: true, color: '#B58CFF', labelDx: -16, labelDy: -10 },
  { from: 'gateway', to: 'grpc1', label: 'gRPC', animated: true, color: '#72FFB2', labelDx: 14, labelDy: -10 },
  { from: 'kafka', to: 'postgres', label: 'CONSUME', animated: true, color: '#B58CFF', labelDx: -24, labelDy: 14 },
  { from: 'grpc1', to: 'redis', label: 'CACHE', animated: false, color: '#D4C29D', labelDx: -18, labelDy: 10 },
  { from: 'grpc1', to: 'grpc2', label: 'DELEGATE', animated: true, color: '#72FFB2', labelDx: 28, labelDy: -8 },
  { from: 'grpc2', to: 'postgres', label: 'WRITE', animated: false, color: '#7DE2FF', labelDx: 0, labelDy: 16 },
  { from: 'kafka', to: 'redis', label: 'STREAM', animated: true, color: '#B58CFF', labelDx: 0, labelDy: -10 },
]

function getNodePos(nodeId, w, h) {
  const node = nodes.find(n => n.id === nodeId)
  if (!node) return { x: 0, y: 0 }
  return { x: (node.x / 100) * w, y: (node.y / 100) * h }
}

export default function SystemVisualization() {
  const headingRef = useRef(null)
  const containerRef = useRef(null)
  const inView = useInView(headingRef, { once: true, amount: 0.3 })
  const [selectedId, setSelectedId] = useState('gateway')

  const selectedNode = nodes.find((n) => n.id === selectedId) || nodes[1]

  const W = 900
  const H = 480

  return (
    <section
      id="systems"
      className="section-base"
      style={{ backgroundColor: '#09090B' }}
    >
      <div className="section-divider" />

      {/* Atmospheric glow */}
      <div style={{
        position: 'absolute',
        top: '30%', left: '30%',
        width: 600, height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(181,140,255,0.05) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div className="site-container">
        {/* Header */}
        <div ref={headingRef} style={{ marginBottom: '3rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label"
            style={{ marginBottom: '1rem' }}
          >
            SYSTEM ARCHITECTURE
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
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
              DISTRIBUTED<br />
              <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,245,0.38)' }}>
                INFRASTRUCTURE
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              style={{
                padding: '8px 14px',
                border: '1px solid rgba(114,255,178,0.28)',
                backgroundColor: 'rgba(114,255,178,0.05)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: 6, height: 6, borderRadius: '50%',
                  backgroundColor: '#72FFB2',
                }} />
                <span className="font-mono" style={{
                  fontSize: '0.7rem',
                  color: '#72FFB2',
                  letterSpacing: '0.08em',
                }}>
                  CLICK ANY NODE TO INSPECT
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Visualization + Inspector */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'relative',
            width: '100%',
            border: '1px solid rgba(255,255,255,0.08)',
            backgroundColor: '#0D0D10',
            overflow: 'hidden',
          }}
        >
          {/* Background grid */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }} />

          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            style={{ display: 'block', position: 'relative', zIndex: 1 }}
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {edges.map((e, i) => (
                <marker
                  key={i}
                  id={`arrow-${i}`}
                  markerWidth="6" markerHeight="6"
                  refX="5" refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L6,3 z" fill={e.color + '80'} />
                </marker>
              ))}
            </defs>

            {/* ─── Edges ─── */}
            {edges.map((edge, i) => {
              const from = getNodePos(edge.from, W, H)
              const to = getNodePos(edge.to, W, H)
              const mx = (from.x + to.x) / 2
              const my = (from.y + to.y) / 2 - 20
              const lx = (from.x + to.x) / 2 + (edge.labelDx || 0)
              const ly = (from.y + to.y) / 2 + (edge.labelDy || 0)
              const isConnected = edge.from === selectedId || edge.to === selectedId

              return (
                <g key={i} style={{ opacity: isConnected ? 1 : 0.45, transition: 'opacity 0.25s' }}>
                  {/* Static base line */}
                  <path
                    d={`M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`}
                    fill="none"
                    stroke={isConnected ? edge.color + '70' : edge.color + '25'}
                    strokeWidth={isConnected ? 1.5 : 1}
                  />
                  {/* Animated data flow */}
                  {edge.animated && (
                    <path
                      d={`M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`}
                      fill="none"
                      stroke={edge.color + '85'}
                      strokeWidth={1.75}
                      strokeDasharray="6 20"
                      markerEnd={`url(#arrow-${i})`}
                      style={{ animation: `dash-flow ${2 + i * 0.3}s linear infinite` }}
                    />
                  )}

                  {/* Edge label */}
                  <text
                    x={lx} y={ly}
                    textAnchor="middle"
                    fill={isConnected ? edge.color : edge.color + '95'}
                    fontSize={9}
                    fontFamily="IBM Plex Mono"
                  >
                    {edge.label}
                  </text>
                </g>
              )
            })}

            {/* ─── Nodes ─── */}
            {nodes.map((node) => {
              const pos = { x: (node.x / 100) * W, y: (node.y / 100) * H }
              const isSelected = node.id === selectedId
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${node.label} ${node.sublabel}`}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedId(node.id)
                    }
                  }}
                  style={{ cursor: 'pointer', outline: 'none' }}
                >
                  {/* Selected highlight ring */}
                  {isSelected && (
                    <rect
                      x={pos.x - 46} y={pos.y - 24}
                      width={92} height={48}
                      rx={4}
                      fill="none"
                      stroke={node.color}
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                    />
                  )}

                  {/* Main node */}
                  <rect
                    x={pos.x - 42} y={pos.y - 20}
                    width={84} height={40}
                    rx={3}
                    fill={isSelected ? '#16161C' : '#0F0F12'}
                    stroke={isSelected ? node.color : node.color + '55'}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />

                  {/* Node label */}
                  <text
                    x={pos.x} y={pos.y - 3}
                    textAnchor="middle"
                    fill={node.color}
                    fontSize={9.5}
                    fontFamily="IBM Plex Mono"
                    fontWeight="600"
                  >
                    {node.label}
                  </text>
                  <text
                    x={pos.x} y={pos.y + 10}
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.62)"
                    fontSize={7.5}
                    fontFamily="IBM Plex Mono"
                  >
                    {node.sublabel}
                  </text>

                  {/* Status dot */}
                  <circle
                    cx={pos.x + 36} cy={pos.y - 14}
                    r={3}
                    fill={node.color}
                  />

                  {/* Metrics sub-caption */}
                  {node.metrics.map((m, mi) => (
                    <text
                      key={mi}
                      x={pos.x}
                      y={pos.y + 32 + mi * 11}
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.52)"
                      fontSize={8}
                      fontFamily="IBM Plex Mono"
                    >
                      {m}
                    </text>
                  ))}
                </g>
              )
            })}
          </svg>

          {/* Inspector Details Bar */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              borderTop: '1px solid rgba(255,255,255,0.08)',
              backgroundColor: '#111115',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ flex: '1 1 360px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: selectedNode.color }} />
                <span className="font-mono" style={{ fontSize: '0.78rem', color: selectedNode.color, fontWeight: 600, letterSpacing: '0.08em' }}>
                  {selectedNode.label} // {selectedNode.sublabel}
                </span>
              </div>
              <p className="font-inter" style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.55 }}>
                {selectedNode.details}
              </p>
            </div>

            <div
              style={{
                padding: '8px 14px',
                border: `1px solid ${selectedNode.color}45`,
                backgroundColor: `${selectedNode.color}10`,
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.1em', marginBottom: 2 }}>
                MEASURED IMPACT
              </div>
              <div className="font-mono" style={{ fontSize: '0.78rem', color: selectedNode.color }}>
                {selectedNode.impact}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
