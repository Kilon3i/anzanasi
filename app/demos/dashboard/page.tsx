import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SokoDashboard } from '@/components/demos/soko-dashboard'
import '@/styles/soko-dashboard-demo.css'

export const metadata: Metadata = {
  title: 'Business Dashboard Demo | Anzanasi',
  description: 'Explore an interactive business dashboard preview with sales analytics, inventory, exports, and activity.',
}

export default function DashboardDemoPage() {
  return (
    <div className="soko-dashboard-page">
      <div className="soko-demo-banner">
        <Link href="/demos"><ArrowLeft className="size-4" /> Back to all demos</Link>
        <span>Business dashboard · Sample data</span>
      </div>
      <SokoDashboard />
    </div>
  )
}
