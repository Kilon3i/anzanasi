'use client'

import React, { useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export function TiltCard({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [glarePos, setGlarePos] = useState({ x: 0, y: 0, opacity: 0 })

  const springConfig = { stiffness: 260, damping: 20 }
  const rotateX = useSpring(0, springConfig)
  const rotateY = useSpring(0, springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Max rotation 10 degrees
    rotateX.set(((y - centerY) / centerY) * -9)
    rotateY.set(((x - centerX) / centerX) * 9)

    setGlarePos({ x, y, opacity: 0.18 })
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    setGlarePos((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative perspective-1000 ${className}`}
    >
      {/* Dynamic Specular Glare */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300 z-20"
        style={{
          opacity: glarePos.opacity,
          background: `radial-gradient(circle 220px at ${glarePos.x}px ${glarePos.y}px, rgba(255,255,255,0.4), transparent 80%)`,
        }}
      />
      {children}
    </motion.div>
  )
}