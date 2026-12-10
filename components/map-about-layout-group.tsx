'use client'

import { LayoutGroup } from 'framer-motion'
import type { ReactNode } from 'react'

export function MapAboutLayoutGroup({ children }: { children: ReactNode }) {
  return <LayoutGroup id="map-about-handoff">{children}</LayoutGroup>
}
