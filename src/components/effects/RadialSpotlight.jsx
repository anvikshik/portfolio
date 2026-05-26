import { useEffect, useRef } from 'react'

export default function RadialSpotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      el.style.background = `radial-gradient(
        600px circle at ${x}% ${y}%,
        rgba(125, 226, 255, 0.04) 0%,
        rgba(181, 140, 255, 0.02) 30%,
        transparent 65%
      )`
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div
      ref={ref}
      className="fixed inset-0 pointer-events-none z-0 transition-all duration-300"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
