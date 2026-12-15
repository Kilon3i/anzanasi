import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { PosWorkspace } from '@/components/pos-demo/pos-workspace'
import '@/styles/pos-demo.css'

export const metadata: Metadata = {
  title: 'Restaurant POS Demo | Anzanasi',
  description: 'Explore the Kijani restaurant point-of-sale demo, including orders, kitchen tickets, menu management, reports, and settings.',
}

export default function PosDemoPage() {
  return (
    <div className="pos-demo-page">
      <div className="pos-demo-banner">
        <Link href="/demos"><ArrowLeft className="size-4" /> Back to all demos</Link>
        <span>Restaurant operations · Interactive preview</span>
      </div>
      <PosWorkspace />
    </div>
  )
}
