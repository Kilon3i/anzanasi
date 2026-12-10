'use client'

import { useEffect, useRef } from 'react'

export function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrame = 0
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Particle system
    interface Particle {
      x: number
      y: number
      vx: number
      vy: number
      radius: number
    }

    const particles: Particle[] = []
    const particleCount = 50
    const connectionDistance = 150

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 1,
        radius: Math.random() * 1.5 + 0.5,
      })
    }

    const animate = () => {
      animationFrame = 0
      if (document.hidden) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update particles
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        // Bounce off walls
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        // Keep particles in bounds
        particle.x = Math.max(0, Math.min(canvas.width, particle.x))
        particle.y = Math.max(0, Math.min(canvas.height, particle.y))
      })

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < connectionDistance) {
            const opacity = 1 - distance / connectionDistance
            ctx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.15})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Draw particles with glow
      particles.forEach((particle) => {
        // Glow effect
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.radius * 3
        )
        gradient.addColorStop(0, 'rgba(147, 197, 253, 0.3)')
        gradient.addColorStop(1, 'rgba(147, 197, 253, 0)')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2)
        ctx.fill()

        // Core particle
        ctx.fillStyle = 'rgba(96, 165, 250, 0.5)'
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      if (!motionPreference.matches) animationFrame = requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (document.hidden || animationFrame) return
      animate()
    }

    const handleMotionPreference = () => {
      if (motionPreference.matches) {
        cancelAnimationFrame(animationFrame)
        animationFrame = 0
        animate()
      } else {
        startAnimation()
      }
    }

    startAnimation()
    document.addEventListener('visibilitychange', startAnimation)
    motionPreference.addEventListener('change', handleMotionPreference)

    return () => {
      cancelAnimationFrame(animationFrame)
      document.removeEventListener('visibilitychange', startAnimation)
      motionPreference.removeEventListener('change', handleMotionPreference)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ opacity: 0.25 }}
    />
  )
}
