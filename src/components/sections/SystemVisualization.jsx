import { useRef } from 'react'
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
  },
  {
    id: 'gateway',
    label: 'API GATEWAY',
    sublabel: 'Node.js + Nginx',
    color: '#7DE2FF',
    x: 50,
    y: 30,
    metrics: ['250+ RPS', 'Rate Limited', 'JWT Auth'],
  },
  {
    id: 'kafka',
    label: 'KAFKA',
    sublabel: 'Event Streaming',
    color: '#B58CFF',
    x: 25,
    y: 55,
    metrics: ['3 Partitions', '99.9% Delivery', 'Async'],
  },
  {
    id: 'grpc1',
    label: 'gRPC SERVICE',
    sublabel: 'User Service',
    color: '#72FFB2',
    x: 72,
    y: 52,
    metrics: ['Protobuf', '< 5ms P50'],
  },
  {
    id: 'grpc2',
    label: 'gRPC SERVICE',
    sublabel: 'Health Service',
    color: '#72FFB2',
    x: 88,
    y: 68,
    metrics: ['Protobuf', 'gRPC-TLS'],
  },
  {
    id: 'postgres',
    label: 'POSTGRESQL',
    sublabel: 'Primary DB',
    color: '#7DE2FF',
    x: 38,
    y: 80,
    metrics: ['R/W Replicas', 'Pooled Conns'],
  },
  {
    id: 'redis',
    label: 'REDIS',
    sublabel: 'Cache Layer',
    color: '#D4C29D',
    x: 62,
    y: 82,
    metrics: ['< 1ms', 'LRU Cache'],
  },
]

const edges = [
  { from: 'client', to: 'gateway', label: 'HTTPS', animated: true, color: '#D4C29D' },
  { from: 'gateway', to: 'kafka', label: 'PRODUCE', animated: true, color: '#B58CFF' },
  { from: 'gateway', to: 'grpc1', label: 'gRPC CALL', animated: true, color: '#72FFB2' },
  { from: 'kafka', to: 'postgres', label: 'CONSUME', animated: true, color: '#B58CFF' },
  { from: 'grpc1', to: 'redis', label: 'CACHE', animated: false, color: '#D4C29D' },
  { from: 'grpc1', to: 'grpc2', label: 'DELEGATE', animated: true, color: '#72FFB2' },
  { from: 'grpc2', to: 'postgres', label: 'WRITE', animated: false, color: '#7DE2FF' },
  { from: 'kafka', to: 'redis', label: 'STREAM', animated: true, color: '#B58CFF' },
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

  const W = 900
  const H = 500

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
        <div ref={headingRef} style={{ marginBottom: '4rem' }}>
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
              <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,245,0.3)' }}>
                INFRASTRUCTURE
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              style={{
                padding: '8px 16px',
                border: '1px solid rgba(114,255,178,0.2)',
                backgroundColor: 'rgba(114,255,178,0.04)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: 6, height: 6, borderRadius: '50%',
                  backgroundColor: '#72FFB2',
                  animation: 'status-pulse 1.5s ease-in-out infinite',
                }} />
                <span className="font-mono" style={{
                  fontSize: '0.6rem',
                  color: '#72FFB2',
                  letterSpacing: '0.1em',
                }}>
                  LIVE SIMULATION
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Visualization */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{
            position: 'relative',
            width: '100%',
            border: '1px solid rgba(255,255,255,0.05)',
            backgroundColor: '#0D0D10',
            overflow: 'hidden',
          }}
        >
          {/* Background grid */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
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
                  <path d="M0,0 L0,6 L6,3 z" fill={e.color + '60'} />
                </marker>
              ))}
            </defs>

            {/* ─── Edges ─── */}
            {edges.map((edge, i) => {
              const from = getNodePos(edge.from, W, H)
              const to = getNodePos(edge.to, W, H)
              const mx = (from.x + to.x) / 2
              const my = (from.y + to.y) / 2 - 30

              return (
                <g key={i}>
                  {/* Static base line */}
                  <path
                    d={`M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`}
                    fill="none"
                    stroke={edge.color + '20'}
                    strokeWidth={1}
                  />
                  {/* Animated data flow */}
                  {edge.animated && (
                    <path
                      d={`M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`}
                      fill="none"
                      stroke={edge.color + '60'}
                      strokeWidth={1.5}
                      strokeDasharray="6 20"
                      markerEnd={`url(#arrow-${i})`}
                      style={{ animation: `dash-flow ${2 + i * 0.3}s linear infinite` }}
                    />
                  )}

                  {/* Edge label */}
                  <text
                    x={mx} y={my - 4}
                    textAnchor="middle"
                    fill={edge.color + '80'}
                    fontSize={8}
                    fontFamily="IBM Plex Mono"
                  >
                    {edge.label}
                  </text>
                </g>
              )
            })}

            {/* ─── Nodes ─── */}
            {nodes.map((node, i) => {
              const pos = { x: (node.x / 100) * W, y: (node.y / 100) * H }
              return (
                <g key={node.id}>
                  {/* Outer glow ring */}
                  <circle
                    cx={pos.x} cy={pos.y} r={22}
                    fill="none"
                    stroke={node.color + '20'}
                    strokeWidth={1}
                    style={{ animation: `node-pulse ${2.5 + i * 0.2}s ease-in-out infinite` }}
                  />

                  {/* Main node */}
                  <rect
                    x={pos.x - 32} y={pos.y - 16}
                    width={64} height={32}
                    rx={2}
                    fill="#0F0F12"
                    stroke={node.color + '40'}
                    strokeWidth={1}
                  />

                  {/* Node label */}
                  <text
                    x={pos.x} y={pos.y - 2}
                    textAnchor="middle"
                    fill={node.color}
                    fontSize={7.5}
                    fontFamily="IBM Plex Mono"
                    fontWeight="500"
                  >
                    {node.label}
                  </text>
                  <text
                    x={pos.x} y={pos.y + 8}
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.3)"
                    fontSize={6}
                    fontFamily="IBM Plex Mono"
                  >
                    {node.sublabel}
                  </text>

                  {/* Status dot */}
                  <circle
                    cx={pos.x + 28} cy={pos.y - 12}
                    r={2.5}
                    fill={node.color}
                    style={{ animation: `node-pulse 1.8s ease-in-out infinite ${i * 0.2}s` }}
                  />

                  {/* Metrics tooltip */}
                  {node.metrics.map((m, mi) => (
                    <text
                      key={mi}
                      x={pos.x}
                      y={pos.y + 28 + mi * 9}
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.2)"
                      fontSize={6}
                      fontFamily="IBM Plex Mono"
                    >
                      {m}
                    </text>
                  ))}
                </g>
              )
            })}

            {/* Legend */}
            <text x={20} y={H - 20} fill="rgba(255,255,255,0.15)" fontSize={7} fontFamily="IBM Plex Mono">
              API GATEWAY → KAFKA → gRPC SERVICES // MICROSERVICES MESH v2.1
            </text>
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
