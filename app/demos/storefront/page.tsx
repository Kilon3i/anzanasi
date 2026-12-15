import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { DemoStorefront } from '@/components/demos/demo-storefront'

export const metadata: Metadata = {
  title: 'Ecommerce Storefront Demo | Anzanasi',
  description: 'Try an interactive ecommerce storefront demo built by Anzanasi.',
}

export default function StorefrontDemoPage() {
  return (
    <>
      <Header />
      <DemoStorefront />
    </>
  )
}
