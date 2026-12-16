'use client'

import { useEffect, useRef } from 'react'

type StoreNode = {
  x: number
  y: number
  featured?: boolean
}

function createStoreNodes(count: number): StoreNode[] {
  const nodes: StoreNode[] = [{ x: 0, y: -0.48, featured: true }]
  const minimumDistance = 0.15
  let attempts = 0

  while (nodes.length < count && attempts < count * 1000) {
    attempts += 1
    const radius = Math.sqrt(Math.random()) * 0.88
    const angle = Math.PI + Math.random() * Math.PI
    const candidate = {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    }

    if (
      nodes.some(
        (node) => Math.hypot(node.x - candidate.x, node.y - candidate.y) < minimumDistance,
      )
    ) {
      continue
    }

    nodes.push(candidate)
  }

  return nodes
}

const storeNodes = createStoreNodes(34)

export function AboutStoreGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    let width = 0
    let height = 0
    let pixelRatio = 1
    let animationFrame = 0
    let pointerX = -Infinity
    let pointerY = -Infinity

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
      scheduleDraw()
    }

    const scheduleDraw = () => {
      if (animationFrame || document.hidden) return
      animationFrame = window.requestAnimationFrame(draw)
    }

    const resizeObserver = new ResizeObserver(() => {
      resize()
      scheduleDraw()
    })
    resizeObserver.observe(canvas)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('visibilitychange', scheduleDraw)
    const themeObserver = new MutationObserver(scheduleDraw)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    const draw = () => {
      animationFrame = 0
      const bounds = canvas.getBoundingClientRect()
      const centerX = width * 0.52
      const radius = Math.min(width * 0.48, height * 1.05)
      const centerY = height * 0.84
      const pointerInside =
        pointerX >= bounds.left &&
        pointerX <= bounds.right &&
        pointerY >= bounds.top &&
        pointerY <= bounds.bottom
      const localPointerX = pointerX - bounds.left
      const localPointerY = pointerY - bounds.top
      const isDark = document.documentElement.classList.contains('dark')
      const nodeColor = isDark ? '112, 209, 237' : '26, 135, 160'
      const greenColor = isDark ? '74, 222, 128' : '22, 163, 74'
      let featuredPointX = 0
      let featuredPointY = 0
      let hasFeaturedPoint = false
      let featuredHovered = false
      const getPoint = (node: StoreNode) => {
        const x = centerX + node.x * radius
        const y = centerY + node.y * radius
        const dx = x - localPointerX
        const dy = y - localPointerY
        const distance = Math.hypot(dx, dy)
        const influence = pointerInside ? Math.max(0, 1 - distance / 115) : 0
        const displacement = distance > 0 ? influence * 11 : 0

        return {
          x: x + (influence > 0 && distance > 0 ? (dx / distance) * displacement : 0),
          y: y + (influence > 0 && distance > 0 ? (dy / distance) * displacement : 0),
          influence,
          pointerDistance: distance,
        }
      }

      context.clearRect(0, 0, width, height)

      storeNodes.forEach((node) => {
        const point = getPoint(node)
        const isFeatured = node.featured
        const color = isFeatured ? greenColor : nodeColor
        const iconWidth = 15 + point.influence * 2
        const iconHeight = 14 + point.influence * 2

        context.save()
        context.translate(point.x, point.y)
        context.strokeStyle = `rgba(${color}, ${isFeatured ? 0.9 : 0.55 + point.influence * 0.4})`
        context.fillStyle = isDark ? 'rgba(8, 23, 31, 0.82)' : 'rgba(245, 250, 250, 0.82)'
        context.lineWidth = 1.15
        context.lineJoin = 'round'

        context.beginPath()
        context.moveTo(-iconWidth * 0.52, -iconHeight * 0.12)
        context.lineTo(-iconWidth * 0.4, -iconHeight * 0.48)
        context.lineTo(iconWidth * 0.4, -iconHeight * 0.48)
        context.lineTo(iconWidth * 0.52, -iconHeight * 0.12)
        context.lineTo(iconWidth * 0.43, -iconHeight * 0.12)
        context.lineTo(iconWidth * 0.43, iconHeight * 0.48)
        context.lineTo(-iconWidth * 0.43, iconHeight * 0.48)
        context.lineTo(-iconWidth * 0.43, -iconHeight * 0.12)
        context.closePath()
        context.fill()
        context.stroke()

        context.beginPath()
        context.moveTo(-iconWidth * 0.52, -iconHeight * 0.12)
        context.lineTo(iconWidth * 0.52, -iconHeight * 0.12)
        context.moveTo(-iconWidth * 0.2, -iconHeight * 0.12)
        context.lineTo(-iconWidth * 0.2, iconHeight * 0.48)
        context.moveTo(iconWidth * 0.16, -iconHeight * 0.12)
        context.lineTo(iconWidth * 0.16, iconHeight * 0.48)
        context.stroke()

        if (isFeatured) {
          context.beginPath()
          context.arc(0, -iconHeight * 0.48, 4.2, 0, Math.PI * 2)
          context.fillStyle = greenColor
          context.shadowColor = `rgba(${greenColor}, 0.75)`
          context.shadowBlur = 12
          context.fill()
          context.shadowBlur = 0

          featuredPointX = point.x
          featuredPointY = point.y
          hasFeaturedPoint = true
          featuredHovered = pointerInside && point.pointerDistance < 24
        }

        context.restore()
      })

      canvas.style.cursor = featuredHovered ? 'pointer' : 'default'

      if (hasFeaturedPoint) {
        const customerLabel = '+10,000 customers'
        context.font = '600 12px Geist, Arial, sans-serif'
        const labelWidth = context.measureText(customerLabel).width
        const labelX = Math.min(featuredPointX + 17, width - labelWidth - 12)
        const labelY = featuredPointY - 4

        context.beginPath()
        context.roundRect(labelX - 8, labelY - 12, labelWidth + 16, 24, 12)
        context.fillStyle = isDark ? 'rgba(5, 46, 22, 0.88)' : 'rgba(220, 252, 231, 0.95)'
        context.fill()
        context.fillStyle = isDark ? '#86efac' : '#15803d'
        context.textBaseline = 'middle'
        context.fillText(customerLabel, labelX, labelY)
      }

      // if (featuredHovered) {
      //   const label = 'Your business'
      //   context.font = '600 2px Geist, Arial, sans-serif'
      //   const labelWidth = context.measureText(label).width
      //   const labelX = Math.min(featuredPointX + 17, width - labelWidth - 12)
      //   const labelY = featuredPointY - 25

      //   context.beginPath()
      //   context.roundRect(labelX - 8, labelY - 12, labelWidth + 16, 24, 12)
      //   context.fillStyle = isDark ? 'rgba(5, 46, 22, 0.88)' : 'rgba(220, 252, 231, 0.95)'
      //   context.fill()
      //   context.fillStyle = isDark ? '#86efac' : '#15803d'
      //   context.textBaseline = 'middle'
      //   context.fillText(label, labelX, labelY)
      // }

    }

    resize()
    scheduleDraw()

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('visibilitychange', scheduleDraw)
      resizeObserver.disconnect()
      themeObserver.disconnect()
      canvas.style.cursor = ''
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-auto h-full w-full cursor-default"
    />
  )
}
