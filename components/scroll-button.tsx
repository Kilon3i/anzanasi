'use client'

import { Button } from '@/components/ui/button'
import { ReactNode } from 'react'

interface ScrollButtonProps {
  sectionId: string
  children: ReactNode
  variant?: 'default' | 'outline' | 'ghost' | 'secondary' | 'destructive' | 'link'
  className?: string
}

export function ScrollButton({ sectionId, children, variant, className }: ScrollButtonProps) {
  const handleClick = () => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Button onClick={handleClick} variant={variant} className={className}>
      {children}
    </Button>
  )
}
