'use client'

import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!glowRef.current) return
      glowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-30 w-[450px] h-[450px] rounded-full bg-radial from-blue-500/15 via-cyan-400/5 to-transparent blur-3xl will-change-transform"
      style={{ willChange: 'transform' }}
    />
  )
}