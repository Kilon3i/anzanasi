'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function AboutHandoffMarker() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const update = () => {
      const about = document.getElementById('about')
      if (!about) return
      const aboutTop = window.scrollY + about.getBoundingClientRect().top
      setActive(window.scrollY + window.innerHeight * 0.95 >= aboutTop)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('lenis-scroll', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('lenis-scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="relative h-1 w-12 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400">
      {active && (
        <motion.div
          layoutId="map-about-handoff"
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-amber-300 shadow-[0_0_18px_rgba(252,211,77,0.5)]"
        />
      )}
    </div>
  )
}
