import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const [isHovering, setIsHovering] = useState(false)
  const [isHidden, setIsHidden] = useState(false)

  const springConfig = { damping: 25, stiffness: 700, mass: 0.5 }
  const smoothX = useSpring(cursorX, springConfig)
  const smoothY = useSpring(cursorY, springConfig)

  const trailX = useSpring(cursorX, { damping: 35, stiffness: 200, mass: 1 })
  const trailY = useSpring(cursorY, { damping: 35, stiffness: 200, mass: 1 })

  useEffect(() => {
    const onMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const onEnter = (e) => {
      const target = e.target
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.dataset.cursor === 'hover'
      ) {
        setIsHovering(true)
      }
    }

    const onLeave = () => setIsHovering(false)
    const onMouseLeave = () => setIsHidden(true)
    const onMouseEnter = () => setIsHidden(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onEnter, { passive: true })
    document.addEventListener('mouseout', onLeave, { passive: true })
    document.documentElement.addEventListener('mouseleave', onMouseLeave)
    document.documentElement.addEventListener('mouseenter', onMouseEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      document.documentElement.removeEventListener('mouseleave', onMouseLeave)
      document.documentElement.removeEventListener('mouseenter', onMouseEnter)
    }
  }, [cursorX, cursorY])

  return (
    <>
      {/* Trail dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isHidden ? 0 : 0.4,
        }}
      >
        <div
          style={{
            width: isHovering ? 48 : 32,
            height: isHovering ? 48 : 32,
            border: `6px solid rgba(212,194,157,0.5)`,
            borderRadius: '50%',
            transition: 'width 0.3s, height 0.3s',
          }}
        />
      </motion.div>

      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isHidden ? 0 : 1,
        }}
      >
        {/* Crosshair dot */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              width: isHovering ? 10 : 6,
              height: isHovering ? 10 : 6,
              backgroundColor: '#D4C29D',
              borderRadius: '50%',
              transition: 'width 0.2s, height 0.2s',
              boxShadow: '0 0 8px rgba(212,194,157,0.8)',
            }}
          />
          {/* Crosshair lines */}
          {true && (
            <>
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 16, height: 1,
                backgroundColor: 'rgba(212,194,157,0.4)',
              }} />
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 1, height: 16,
                backgroundColor: 'rgba(212,194,157,0.4)',
              }} />
            </>
          )}
        </div>
      </motion.div>
    </>
  )
}
