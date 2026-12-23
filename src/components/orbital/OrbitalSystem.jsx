import { useRef } from 'react'

export default function OrbitalSystem() {
  const svgRef = useRef(null)

  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: 560 }}>
      {/* Atmospheric glow */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div style={{
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(125,226,255,0.06) 0%, rgba(181,140,255,0.03) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }} />
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 600 600"
        width="100%"
        height="100%"
        style={{ maxWidth: 600, position: 'relative', zIndex: 1, overflow: 'visible' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Radar sweep gradient */}
          <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7DE2FF" stopOpacity="0" />
            <stop offset="100%" stopColor="#7DE2FF" stopOpacity="0.25" />
          </linearGradient>

          {/* Scanline gradient */}
          <linearGradient id="scanlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7DE2FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#7DE2FF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#7DE2FF" stopOpacity="0" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glow-accent" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Orbit paths for motion path */}
          <path id="orbit-path-1" d="M 300 300 m -160 0 a 160 70 0 1 1 320 0 a 160 70 0 1 1 -320 0" fill="none" />
          <path id="orbit-path-2" d="M 300 300 m -220 0 a 220 95 0 1 1 440 0 a 220 95 0 1 1 -440 0" fill="none" />
          <path id="orbit-path-3" d="M 300 300 m -265 0 a 265 110 0 1 1 530 0 a 265 110 0 1 1 -530 0" fill="none" />

          <clipPath id="right-half">
            <rect x="300" y="0" width="300" height="600" />
          </clipPath>
        </defs>

        {/* ─── Background grid dots ─── */}
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 8 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={80 + col * 70}
              cy={80 + row * 70}
              r={0.8}
              fill="rgba(255,255,255,0.12)"
            />
          ))
        )}

        {/* ─── Concentric radar rings ─── */}
        {[60, 100, 140, 180, 220, 265].map((r, i) => (
          <circle
            key={r}
            cx={300}
            cy={300}
            r={r}
            fill="none"
            stroke={i === 4 ? 'rgba(125,226,255,0.15)' : 'rgba(255,255,255,0.04)'}
            strokeWidth={i === 4 ? 1 : 0.5}
          />
        ))}

        {/* ─── Crosshair lines ─── */}
        <line x1={300} y1={60} x2={300} y2={540} stroke="rgba(255,255,255,0.04)" strokeWidth={0.5} />
        <line x1={60} y1={300} x2={540} y2={300} stroke="rgba(255,255,255,0.04)" strokeWidth={0.5} />

        {/* Crosshair tick marks */}
        {[-200, -140, -80, -40, 40, 80, 140, 200].map((offset) => (
          <g key={offset}>
            <line
              x1={300 + offset} y1={296}
              x2={300 + offset} y2={304}
              stroke="rgba(255,255,255,0.15)" strokeWidth={0.8}
            />
            <line
              x1={296} y1={300 + offset}
              x2={304} y2={300 + offset}
              stroke="rgba(255,255,255,0.15)" strokeWidth={0.8}
            />
          </g>
        ))}

        {/* ─── ORBITAL RING 1 (inner, tilted) ─── */}
        <g style={{ transformOrigin: '300px 300px', animation: 'orbit-cw 18s linear infinite' }}>
          <ellipse
            cx={300} cy={300}
            rx={160} ry={70}
            fill="none"
            stroke="rgba(212,194,157,0.2)"
            strokeWidth={1}
            strokeDasharray="4 6"
          />
        </g>

        {/* ─── ORBITAL RING 2 (mid, opposite) ─── */}
        <g style={{ transformOrigin: '300px 300px', animation: 'orbit-ccw 28s linear infinite' }}>
          <ellipse
            cx={300} cy={300}
            rx={220} ry={95}
            fill="none"
            stroke="rgba(125,226,255,0.15)"
            strokeWidth={1}
            strokeDasharray="2 8"
          />
        </g>

        {/* ─── ORBITAL RING 3 (outer) ─── */}
        <g style={{ transformOrigin: '300px 300px', animation: 'orbit-cw 42s linear infinite' }}>
          <ellipse
            cx={300} cy={300}
            rx={265} ry={110}
            fill="none"
            stroke="rgba(181,140,255,0.12)"
            strokeWidth={0.8}
            strokeDasharray="1 12"
          />
        </g>

        {/* ─── RADAR SWEEP ─── */}
        <g style={{ transformOrigin: '300px 300px', animation: 'radar-sweep 4s linear infinite' }}>
          <path
            d={`M 300 300 L 300 100 A 200 200 0 0 1 ${300 + 200 * Math.sin(Math.PI / 6)} ${300 - 200 * Math.cos(Math.PI / 6)} Z`}
            fill="url(#radarGrad)"
            opacity={0.6}
          />
          {/* Sweep leading edge line */}
          <line
            x1={300} y1={300}
            x2={300} y2={90}
            stroke="rgba(125,226,255,0.5)"
            strokeWidth={1}
          />
        </g>

        {/* ─── TELEMETRY NODES ─── */}
        {/* Node 1 - Ring 1 at 0° */}
        <g style={{ transformOrigin: '300px 300px', animation: 'orbit-cw 18s linear infinite' }}>
          <circle cx={460} cy={300} r={4} fill="#7DE2FF" filter="url(#glow-cyan)"
            style={{ animation: 'node-pulse 2s ease-in-out infinite' }} />
          <circle cx={460} cy={300} r={8} fill="none" stroke="rgba(125,226,255,0.3)" strokeWidth={1} />
        </g>

        {/* Node 2 - Ring 1 at 180° */}
        <g style={{ transformOrigin: '300px 300px', animation: 'orbit-cw 18s linear infinite' }}>
          <circle cx={140} cy={300} r={3} fill="#D4C29D" filter="url(#glow-accent)"
            style={{ animation: 'node-pulse 2.5s ease-in-out infinite 0.5s' }} />
        </g>

        {/* Node 3 - Ring 2 at 90° */}
        <g style={{ transformOrigin: '300px 300px', animation: 'orbit-ccw 28s linear infinite' }}>
          <circle cx={300} cy={205} r={5} fill="#B58CFF" filter="url(#glow-cyan)"
            style={{ animation: 'node-pulse 3s ease-in-out infinite 1s' }} />
          <circle cx={300} cy={205} r={10} fill="none" stroke="rgba(181,140,255,0.25)" strokeWidth={1} />
        </g>

        {/* Node 4 - Ring 2 at 270° */}
        <g style={{ transformOrigin: '300px 300px', animation: 'orbit-ccw 28s linear infinite' }}>
          <circle cx={300} cy={395} r={3} fill="#72FFB2"
            style={{ animation: 'node-pulse 2.8s ease-in-out infinite 0.8s' }} />
        </g>

        {/* Node 5 - Ring 3 */}
        <g style={{ transformOrigin: '300px 300px', animation: 'orbit-cw 42s linear infinite' }}>
          <circle cx={565} cy={300} r={4} fill="#7DE2FF" filter="url(#glow-cyan)"
            style={{ animation: 'node-pulse 2.2s ease-in-out infinite 0.3s' }} />
          {/* Telemetry label */}
          <text x={572} y={294} fill="rgba(125,226,255,0.7)" fontSize={6} fontFamily="IBM Plex Mono">
            NODE-07
          </text>
          <text x={572} y={302} fill="rgba(255,255,255,0.3)" fontSize={5} fontFamily="IBM Plex Mono">
            ACTIVE
          </text>
        </g>

        {/* ─── CENTER CORE ─── */}
        {/* Outer pulse ring */}
        <circle cx={300} cy={300} r={22} fill="none"
          stroke="rgba(125,226,255,0.2)" strokeWidth={1}
          style={{ animation: 'node-pulse 2s ease-in-out infinite' }} />
        {/* Mid ring */}
        <circle cx={300} cy={300} r={14} fill="none"
          stroke="rgba(212,194,157,0.35)" strokeWidth={1} />
        {/* Core */}
        <circle cx={300} cy={300} r={7} fill="rgba(125,226,255,0.15)"
          stroke="#7DE2FF" strokeWidth={1} filter="url(#glow-cyan)" />
        {/* Center dot */}
        <circle cx={300} cy={300} r={2.5} fill="#D4C29D" filter="url(#glow-accent)" />

        {/* Core crosshair */}
        <line x1={292} y1={300} x2={308} y2={300} stroke="rgba(212,194,157,0.5)" strokeWidth={0.8} />
        <line x1={300} y1={292} x2={300} y2={308} stroke="rgba(212,194,157,0.5)" strokeWidth={0.8} />

        {/* ─── TELEMETRY LABELS ─── */}
        {/* Coordinate labels */}
        <text x={62} y={148} fill="rgba(255,255,255,0.35)" fontSize={6.5} fontFamily="IBM Plex Mono">
          LAT: 26.9°N
        </text>
        <text x={62} y={158} fill="rgba(255,255,255,0.35)" fontSize={6.5} fontFamily="IBM Plex Mono">
          LON: 75.8°E
        </text>

        <text x={410} y={148} fill="rgba(255,255,255,0.35)" fontSize={6.5} fontFamily="IBM Plex Mono" textAnchor="end">
          ALT: 550KM
        </text>
        <text x={410} y={158} fill="rgba(255,255,255,0.35)" fontSize={6.5} fontFamily="IBM Plex Mono" textAnchor="end">
          INC: 53.0°
        </text>

        {/* Bottom labels */}
        <text x={300} y={490} fill="rgba(255,255,255,0.3)" fontSize={6.5} fontFamily="IBM Plex Mono" textAnchor="middle">
          ORBITAL-SYSTEM v2.1.4 // TELEMETRY ACTIVE
        </text>

        {/* Left side vertical label */}
        <text
          x={38} y={300}
          fill="rgba(212,194,157,0.35)"
          fontSize={6.5}
          fontFamily="IBM Plex Mono"
          textAnchor="middle"
          transform="rotate(-90, 38, 300)"
        >
          DISTRIBUTED INFRASTRUCTURE CORE
        </text>

        {/* ─── FLOATING DATA PARTICLES ─── */}
        {/* Animated dashes on orbital path 1 */}
        <use href="#orbit-path-1" fill="none" stroke="rgba(125,226,255,0.4)"
          strokeWidth={1.5} strokeDasharray="3 60"
          style={{ animation: 'dash-flow 3s linear infinite' }} />

        {/* Animated dashes on orbital path 2 */}
        <use href="#orbit-path-2" fill="none" stroke="rgba(181,140,255,0.3)"
          strokeWidth={1} strokeDasharray="2 80"
          style={{ animation: 'dash-flow 5s linear infinite reverse' }} />

        {/* ─── HUD CORNER BRACKETS ─── */}
        {/* Top-left */}
        <path d="M 50 50 L 50 70 M 50 50 L 70 50" stroke="rgba(212,194,157,0.25)" strokeWidth={1} fill="none" />
        {/* Top-right */}
        <path d="M 550 50 L 550 70 M 550 50 L 530 50" stroke="rgba(212,194,157,0.25)" strokeWidth={1} fill="none" />
        {/* Bottom-left */}
        <path d="M 50 550 L 50 530 M 50 550 L 70 550" stroke="rgba(212,194,157,0.25)" strokeWidth={1} fill="none" />
        {/* Bottom-right */}
        <path d="M 550 550 L 550 530 M 550 550 L 530 550" stroke="rgba(212,194,157,0.25)" strokeWidth={1} fill="none" />

        {/* ID badge */}
        <rect x={50} y={52} width={60} height={12} fill="none" stroke="rgba(212,194,157,0.2)" strokeWidth={0.5} />
        <text x={55} y={61} fill="rgba(212,194,157,0.65)" fontSize={5.5} fontFamily="IBM Plex Mono">
          ID: RDS-CORE-01
        </text>

        {/* Status badge */}
        <rect x={490} y={52} width={58} height={12} fill="rgba(114,255,178,0.05)" stroke="rgba(114,255,178,0.25)" strokeWidth={0.5} />
        <circle cx={494} cy={58} r={2} fill="#72FFB2" style={{ animation: 'node-pulse 1.5s ease-in-out infinite' }} />
        <text x={498} y={61} fill="rgba(114,255,178,0.8)" fontSize={5.5} fontFamily="IBM Plex Mono">
          ONLINE
        </text>

        {/* Scan sweep across full SVG */}
        <rect
          x={0} y={0} width={600} height={2}
          fill="url(#scanlineGrad)"
          style={{ animation: 'scanline-y 6s linear infinite', opacity: 0.5 }}
        />
      </svg>

      {/* CSS keyframes injected via style tag */}
      <style>{`
        @keyframes orbit-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-ccw {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes radar-sweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes node-pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.5); opacity: 1; }
        }
        @keyframes dash-flow {
          from { stroke-dashoffset: 200; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes scanline-y {
          from { transform: translateY(0); }
          to { transform: translateY(600px); }
        }
      `}</style>
    </div>
  )
}
