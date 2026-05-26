import { useEffect } from 'react'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import CustomCursor from './components/effects/CustomCursor'
import RadialSpotlight from './components/effects/RadialSpotlight'
import Nav from './components/layout/Nav'
import Hero from './components/sections/Hero'
import MetricsDashboard from './components/sections/MetricsDashboard'
import ExperienceArchive from './components/sections/ExperienceArchive'
import TechMatrix from './components/sections/TechMatrix'
import SystemVisualization from './components/sections/SystemVisualization'
import ContactTerminal from './components/sections/ContactTerminal'

export default function App() {
  // Initialize smooth scroll + GSAP ScrollTrigger sync
  useSmoothScroll()

  return (
    <div
      className="noise-overlay"
      style={{
        backgroundColor: '#09090B',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      {/* Global visual effects */}
      <CustomCursor />
      <RadialSpotlight />

      {/* Navigation */}
      <Nav />

      {/* Page sections */}
      <main>
        <Hero />
        <MetricsDashboard />
        <ExperienceArchive />
        <TechMatrix />
        {/* <SystemVisualization /> */}
        <ContactTerminal />
      </main>
    </div>
  )
}
