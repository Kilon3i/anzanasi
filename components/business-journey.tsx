'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Globe2, Radio, Compass } from 'lucide-react'
import createGlobe, { type Arc, type COBEOptions, type Globe, type Marker } from 'cobe'
import { useTheme } from 'next-themes'
import { useIsMobile } from '@/hooks/use-mobile'

const globePalettes = {
  light: {
    dark: 0.05,
    mapBrightness: 5,
    mapBaseBrightness: 0.12,
    baseColor: [0.42, 0.56, 0.6],
    markerColor: [0.02, 0.48, 0.65],
    glowColor: [0.08, 0.5, 0.58],
    arcColor: [0.02, 0.4, 0.58],
  },
  dark: {
    dark: 0.2,
    mapBrightness: 6,
    mapBaseBrightness: 0.04,
    baseColor: [0.14, 0.22, 0.3],
    markerColor: [0.06, 0.75, 0.95],
    glowColor: [0.04, 0.35, 0.5],
    arcColor: [0.05, 0.68, 0.88],
  },
} satisfies Record<
  'light' | 'dark',
  Pick<
    COBEOptions,
    'dark' | 'mapBrightness' | 'mapBaseBrightness' | 'baseColor' | 'markerColor' | 'glowColor' | 'arcColor'
  >
>

// --- Stage 0: Physical Local Shop Blueprint ---
function LocalStoreBlueprint() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="pointer-events-none absolute h-64 w-64 rounded-full border border-cyan-500/20 dark:border-cyan-400/25 animate-ping [animation-duration:3.2s]" />
      <div className="pointer-events-none absolute h-48 w-48 rounded-full border border-dashed border-foreground/20" />
      <div className="pointer-events-none absolute h-80 w-80 rounded-full border border-foreground/5 dark:border-white/5" />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <svg
          viewBox="0 0 160 140"
          className="h-40 w-40 stroke-foreground fill-none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M 25 55 L 135 55 L 125 35 L 35 35 Z" className="stroke-cyan-600 dark:stroke-cyan-400 fill-cyan-500/10" />
          <line x1="50" y1="35" x2="45" y2="55" />
          <line x1="75" y1="35" x2="72" y2="55" />
          <line x1="100" y1="35" x2="98" y2="55" />
          <line x1="125" y1="35" x2="125" y2="55" />
          <rect x="30" y="55" width="100" height="65" rx="2" />
          <rect x="42" y="72" width="28" height="48" className="stroke-foreground/50" />
          <rect x="80" y="68" width="40" height="32" className="stroke-cyan-600/60 dark:stroke-cyan-400/60 fill-cyan-500/10" />
          <line x1="10" y1="120" x2="150" y2="120" className="stroke-foreground/20" />
        </svg>

        <div className="mt-4 flex items-center gap-2 font-mono text-xs tracking-tight text-foreground/75">
          <MapPin className="h-3.5 w-3.5 text-rose-500" />
          <span> · Physical Nairobi Storefront</span>
        </div>
        <p className="mt-1 font-mono text-[11px] text-foreground/50">
          Limited to immediate foot traffic & closing hours
        </p>
      </motion.div>
    </div>
  )
}

type GlobeLocation = [latitude: number, longitude: number]

function interpolateGlobeLocation(
  from: GlobeLocation,
  to: GlobeLocation,
  progress: number,
): GlobeLocation {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const toDegrees = (radians: number) => (radians * 180) / Math.PI
  const [fromLatitude, fromLongitude] = from.map(toRadians)
  const [toLatitude, toLongitude] = to.map(toRadians)
  const fromVector = [
    Math.cos(fromLatitude) * Math.cos(fromLongitude),
    Math.cos(fromLatitude) * Math.sin(fromLongitude),
    Math.sin(fromLatitude),
  ]
  const toVector = [
    Math.cos(toLatitude) * Math.cos(toLongitude),
    Math.cos(toLatitude) * Math.sin(toLongitude),
    Math.sin(toLatitude),
  ]
  const dot = Math.max(-1, Math.min(1, fromVector.reduce((sum, value, index) => sum + value * toVector[index], 0)))
  const angle = Math.acos(dot)

  if (angle < 0.000001) return from

  const denominator = Math.sin(angle)
  const fromWeight = Math.sin((1 - progress) * angle) / denominator
  const toWeight = Math.sin(progress * angle) / denominator
  const vector = fromVector.map((value, index) => value * fromWeight + toVector[index] * toWeight)
  const latitude = Math.atan2(vector[2], Math.hypot(vector[0], vector[1]))
  const longitude = Math.atan2(vector[1], vector[0])

  return [toDegrees(latitude), toDegrees(longitude)]
}

// --- Stages 1-3: Scroll-Driven Native COBE WebGL Globe ---
function ScrollConnectedGlobe({ stage }: { stage: number }) {
  const { resolvedTheme } = useTheme()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerInteracting = useRef<number | null>(null)
  const pointerInteractionMovement = useRef(0)
  const currentPhiRef = useRef(0.6)
  const targetPhiRef = useRef(0.6)
  const stageRef = useRef(stage)
  const stageStartedAtRef = useRef(0)
  const themeRef = useRef<'light' | 'dark'>(resolvedTheme === 'dark' ? 'dark' : 'light')

  type Destination = { location: GlobeLocation; size: number }
  type Route = { from: GlobeLocation; to: GlobeLocation; size: number }

  const origin: GlobeLocation = [-1.286389, 36.817223]
  const kenyaDestinations: Destination[] = [
    { location: [-4.0435, 39.6682], size: 0.05 },
    { location: [-0.0917, 34.768], size: 0.05 },
    { location: [0.5143, 35.2698], size: 0.05 },
  ]
  const africaDestinations: Destination[] = [
    { location: [-1.9441, 30.0619], size: 0.06 },
    { location: [6.5244, 3.3792], size: 0.06 },
    { location: [30.0444, 31.2357], size: 0.06 },
    { location: [-26.2041, 28.0473], size: 0.06 },
  ]
  const worldwideDestinations: Destination[] = [
    { location: [25.2048, 55.2708], size: 0.07 },
    { location: [51.5074, -0.1278], size: 0.07 },
    { location: [40.7128, -74.006], size: 0.07 },
    { location: [1.3521, 103.8198], size: 0.07 },
  ]

  const getDestinations = (activeStage: number) => {
    if (activeStage === 1) return kenyaDestinations
    if (activeStage === 2) return [...kenyaDestinations, ...africaDestinations]
    return [...kenyaDestinations, ...africaDestinations, ...worldwideDestinations]
  }

  useEffect(() => {
    stageRef.current = stage
    stageStartedAtRef.current = performance.now()
    if (stage === 1) targetPhiRef.current = -2.2
    if (stage === 2) targetPhiRef.current = -2
    if (stage === 3) targetPhiRef.current = -1.2
  }, [stage])

  useEffect(() => {
    themeRef.current = resolvedTheme === 'dark' ? 'dark' : 'light'
  }, [resolvedTheme])

  const getRoutes = (activeStage: number): Route[] =>
    getDestinations(activeStage).map(({ location, size }) => ({ from: origin, to: location, size }))

  useEffect(() => {
    let width = 0
    let globe: Globe | null = null
    let animationFrameId = 0

    const initGlobe = () => {
      if (!canvasRef.current) return
      width = canvasRef.current.offsetWidth || 480

      try {
        const globeOptions: COBEOptions = {
          devicePixelRatio: 2,
          width,
          height: width,
          phi: currentPhiRef.current,
          theta: 0.14,
          ...globePalettes[themeRef.current],
          diffuse: 1.2,
          mapSamples: 16000,
          arcWidth: 0.5,
          arcHeight: 0.28,
          markers: [{ location: origin, size: 0.12 }],
          arcs: getRoutes(stageRef.current).slice(0, 1),
        }

        globe = createGlobe(canvasRef.current, globeOptions)

        const animate = () => {
          if (!globe) return

          if (pointerInteracting.current === null) {
            currentPhiRef.current += (targetPhiRef.current - currentPhiRef.current) * 0.025 + 0.001
          } else {
            currentPhiRef.current += pointerInteractionMovement.current
          }

          const activeStage = stageRef.current
          const routes = getRoutes(activeStage)
          const establishedRouteCount = activeStage === 1 ? 0 : activeStage === 2 ? 3 : 7
          const elapsed = performance.now() - stageStartedAtRef.current
          const routeProgress = routes
            .map((route, index) => {
              if (index < establishedRouteCount) return { route, progress: 1 }

              const newRouteIndex = index - establishedRouteCount
              const progress = Math.max(0, Math.min(1, (elapsed - newRouteIndex * 180) / 850))

              return { route, progress }
            })
            .filter(({ progress }) => progress > 0)

          const markers: Marker[] = [
            { location: origin, size: 0.12 },
            ...routeProgress.map(({ route, progress }) => ({
              location: interpolateGlobeLocation(route.from, route.to, progress),
              size: route.size,
            })),
          ]
          const arcs: Arc[] = routeProgress.map(({ route, progress }) => ({
            from: route.from,
            to: interpolateGlobeLocation(route.from, route.to, progress),
          }))

          globe.update({
            phi: currentPhiRef.current,
            width,
            height: width,
            ...globePalettes[themeRef.current],
            markers,
            arcs,
          })
          animationFrameId = requestAnimationFrame(animate)
        }

        animate()
      } catch (err) {
        console.error('Globe init error:', err)
      }
    }

    const timer = setTimeout(initGlobe, 50)

    const onResize = () => {
      if (canvasRef.current && canvasRef.current.offsetWidth) {
        width = canvasRef.current.offsetWidth
      }
    }
    window.addEventListener('resize', onResize)

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', onResize)
      globe?.destroy()
    }
  }, [])

  return (
    <div className="relative aspect-square w-full max-w-[min(78vw,340px)] md:max-w-[480px] flex items-center justify-center">
      <div className="pointer-events-none absolute h-[75%] w-[75%] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-400/10" />

      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX
          if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing'
        }}
        onPointerUp={() => {
          pointerInteracting.current = null
          pointerInteractionMovement.current = 0
          if (canvasRef.current) canvasRef.current.style.cursor = 'grab'
        }}
        onPointerOut={() => {
          pointerInteracting.current = null
          pointerInteractionMovement.current = 0
          if (canvasRef.current) canvasRef.current.style.cursor = 'grab'
        }}
        onPointerMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current
            pointerInteractionMovement.current = delta * 0.005
            pointerInteracting.current = e.clientX
          }
        }}
        className="h-full w-full cursor-grab opacity-95 transition-opacity duration-700 [contain:layout_paint_size]"
        style={{ width: '100%', height: '100%' }}
      />

      <div className="pointer-events-none absolute bottom-2 flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 py-1.5 font-mono text-xs backdrop-blur-md shadow-lg">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
        </span>
        <span className="text-foreground/80">
          {stage === 1 && 'Broadcasting: Kenya Commerce Mesh'}
          {stage === 2 && 'Routing: Pan-African Multi-Currency Rails'}
          {stage === 3 && 'Active: 24/7 Global Borderless Orders'}
        </span>
      </div>
    </div>
  )
}

const steps = [
  {
    icon: MapPin,
    tag: '01 / The Physical Ceiling',
    title: 'Your storefront starts right here.',
    description:
      'Every great business begins with craft and dedication. But physical doors have fixed hours and foot-traffic boundaries that cap your revenue.',
    color: 'text-cyan-600 dark:text-cyan-400',
  },
  {
    icon: Globe2,
    tag: '02 / Nationwide Reach',
    title: 'Connecting across Kenya in real time.',
    description:
      'The moment you launch online, your shop branches out. Seamless M-Pesa checkouts and real-time inventory systems connect Nairobi to Mombasa, Kisumu, and Eldoret.',
    color: 'text-cyan-600 dark:text-cyan-400',
  },
  {
    icon: Radio,
    tag: '03 / Pan-African Backbone',
    title: 'Crossing regional borders without friction.',
    description:
      'Scale into high-demand regional markets. Multi-currency architecture lets customers in Kigali, Lagos, and Johannesburg buy directly from your digital channels.',
    color: 'text-amber-600 dark:text-amber-400',
  },
  {
    icon: Compass,
    tag: '04 / Worldwide Orbit',
    title: 'Operating 24/7 on global time.',
    description:
      'Your business never goes dark. International card rails, automated scheduling, and cloud infrastructure process transactions while you sleep.',
    color: 'text-cyan-600 dark:text-cyan-400',
  },
]

export function BusinessJourney() {
  const [activeStage, setActiveStage] = useState(0)
  const stepRefs = useRef<(HTMLElement | null)[]>([])
  const isMobile = useIsMobile()

  useEffect(() => {
    const handleScroll = () => {
      const centerY = window.innerHeight / 2
      let closestIdx = 0
      let minDistance = Infinity

      stepRefs.current.forEach((el, index) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const elementCenter = rect.top + rect.height / 2
        const distance = Math.abs(elementCenter - centerY)

        if (distance < minDistance) {
          minDistance = distance
          closestIdx = index
        }
      })

      setActiveStage((prev) => (prev !== closestIdx ? closestIdx : prev))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <section id="journey" className="relative px-4 py-14 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl md:mb-16">
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            Scale Telemetry
          </p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            From local ground{' '}
            <span className="bg-gradient-to-r from-cyan-600 to-amber-600 dark:from-cyan-400 dark:to-amber-300 bg-clip-text text-transparent">
              to borderless reach.
            </span>
          </h2>
        </div>

        <div className="relative grid grid-cols-1 items-start gap-0 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Left Column: Narrative Steps */}
          <div className="col-start-1 row-start-1 space-y-4 md:col-start-1 md:space-y-8">
            {steps.map((step, idx) => {
              const Icon = step.icon
              const isCurrent = activeStage === idx

              return (
                <article
                  key={step.tag}
                  ref={(el) => {
                    stepRefs.current[idx] = el
                  }}
                  className={`flex min-h-[42svh] flex-col justify-center py-8 transition-opacity duration-500 md:min-h-[85vh] md:py-12 ${
                    isCurrent ? 'opacity-100' : 'opacity-35 md:opacity-25'
                  }`}
                >
                  <div className={`mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider ${step.color}`}>
                    <Icon className="h-4 w-4" />
                    <span>{step.tag}</span>
                  </div>
                  <h3 className="mb-4 text-3xl font-bold leading-snug">{step.title}</h3>
                  <p className="max-w-md text-lg leading-relaxed text-foreground/80">{step.description}</p>
                </article>
              )
            })}
          </div>

          {/* Right Column: Sticky Canvas */}
          {!isMobile && (
          <div className="sticky top-28 z-20 col-start-1 row-start-1 flex h-[480px] w-full items-center justify-center self-start md:col-start-2 md:top-28">
            {activeStage === 0 ? (
              <motion.div
                key="stage-shop"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.08 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <LocalStoreBlueprint />
              </motion.div>
            ) : (
              <motion.div
                key="stage-globe"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <ScrollConnectedGlobe stage={activeStage} />
              </motion.div>
            )}
          </div>
          )}
        </div>
      </div>
    </section>
  )
}