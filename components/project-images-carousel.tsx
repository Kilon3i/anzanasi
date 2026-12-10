'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ProjectImageWindow } from '@/components/project-image-window'

interface ProjectImagesCarouselProps {
  images: string[]
  imageFit?: 'cover' | 'contain'
  title: string
}

export function ProjectImagesCarousel({
  images,
  imageFit,
  title,
}: ProjectImagesCarouselProps) {
  const slides = images
  const [carouselRef, api] = useEmblaCarousel({
    align: 'center',
    loop: images.length > 1,
    startIndex: 0,
  })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const updateSelectedIndex = useCallback(() => {
    if (api) setSelectedIndex(api.selectedScrollSnap())
  }, [api])

  useEffect(() => {
    if (!api) return

    updateSelectedIndex()
    api.on('select', updateSelectedIndex)
    api.on('reInit', updateSelectedIndex)

    return () => {
      api.off('select', updateSelectedIndex)
      api.off('reInit', updateSelectedIndex)
    }
  }, [api, updateSelectedIndex])

  useEffect(() => {
    if (!api || images.length < 2 || isHovered || isFocused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const intervalId = window.setInterval(() => api.scrollNext(), 4000)
    return () => window.clearInterval(intervalId)
  }, [api, images.length, isFocused, isHovered])

  const selectedImageIndex = selectedIndex % images.length

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocused(false)
        }
      }}
    >
      <div
        ref={carouselRef}
        className="overflow-hidden py-4"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${title} image gallery`}
      >
        <div className="flex touch-pan-y">
          {slides.map((image, index) => {
            return (
              <div
                key={`${image}-${index}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${images.length}: ${title}`}
                className="min-w-0 shrink-0 grow-0 basis-full"
              >
                <ProjectImageWindow
                  image={image}
                  imageFit={imageFit}
                  title={title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1000px"
                />
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => api?.scrollPrev()}
          aria-label="Show previous image"
          className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400"
        >
          <ArrowLeft className="size-4" />
        </button>
        <div className="flex items-center gap-2" role="group" aria-label="Choose an image">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`Show image ${index + 1} of ${images.length}`}
              aria-current={index === selectedImageIndex ? 'true' : undefined}
              className={`size-2 rounded-full transition-all ${
                index === selectedImageIndex
                  ? 'w-6 bg-blue-500'
                  : 'bg-foreground/25 hover:bg-foreground/50'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => api?.scrollNext()}
          aria-label="Show next image"
          className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  )
}
