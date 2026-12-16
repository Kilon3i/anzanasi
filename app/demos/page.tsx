import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BarChart3, ExternalLink, MonitorSmartphone, ShoppingBag } from 'lucide-react'
import { CursorGlow } from '@/components/cursor-glow'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { MeshBackground } from '@/components/mesh-background'

export const metadata: Metadata = {
  title: 'Interactive Demos | Anzanasi',
  description: 'Explore live ecommerce platforms, a restaurant POS workspace, and an interactive business dashboard.',
}

const demos = [
  {
    href: '/demos/storefront',
    label: 'Ecommerce platforms',
    title: 'Two live stores built for real customers.',
    description: 'Explore our ecommerce work on KejaFit and Classic Auto Spares, or try the interactive sample storefront.',
    icon: ShoppingBag,
    accent: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    iconColor: 'text-emerald-600 dark:text-emerald-300',
    badge: 'Live sites · Product catalogues · Checkout',
    sites: [
      { href: 'https://kejafit.com', label: 'Visit KejaFit', external: true },
      { href: 'https://classicautospares.co.ke', label: 'Visit Classic Auto Spares', external: true },
      { href: '/demos/storefront', label: 'Try sample storefront', external: false },
    ],
  },
  {
    href: '/demos/pos',
    label: 'Restaurant point of sale',
    title: 'Run the whole service from one workspace.',
    description: 'Build tickets, send orders to the kitchen, manage the menu, review service reports and adjust settings.',
    icon: MonitorSmartphone,
    accent: 'from-blue-500/20 via-indigo-500/10 to-violet-500/20',
    iconColor: 'text-blue-600 dark:text-blue-300',
    badge: 'Orders · Kitchen · Menu · Reports',
    screenNote: 'Larger screen required · Best on desktop or tablet',
    sites: undefined,
  },
  {
    href: '/demos/dashboard',
    label: 'Business dashboard',
    title: 'See sales and stock at a glance.',
    description: 'Explore a dashboard preview with revenue trends, channel mix, recent sales, inventory watch and data export.',
    icon: BarChart3,
    accent: 'from-amber-500/20 via-lime-500/10 to-emerald-500/20',
    iconColor: 'text-emerald-700 dark:text-emerald-300',
    badge: 'Analytics · Sales · Inventory',
    sites: undefined,
  },
]

export default function DemosPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <CursorGlow />
      <MeshBackground />
      <Header />
      <section className="relative z-10 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-300">Interactive previews</p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">See what your next system could feel like.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/70">Explore our live ecommerce projects alongside interactive restaurant and dashboard previews. The previews use sample data and never process real sales.</p>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {demos.map((demo) => {
              const Icon = demo.icon
              return (
                <article key={demo.href} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className={`relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${demo.accent}`}>
                    <div className="absolute -left-10 -top-12 size-56 rounded-full border border-foreground/10" />
                    <div className="absolute -bottom-24 -right-8 size-72 rounded-full border border-foreground/10" />
                    <div className="relative flex h-40 w-[min(80%,420px)] items-center justify-center rounded-2xl border border-white/40 bg-white/50 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/50">
                      <Icon className={`size-16 ${demo.iconColor}`} strokeWidth={1.4} />
                      <span className="absolute bottom-4 rounded-full border border-border/70 bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground/70">{demo.badge}</span>
                    </div>
                  </div>
                  <div className="p-7 sm:p-9">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground/55">{demo.label}</p>
                    <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{demo.title}</h2>
                    <p className="mt-3 max-w-xl leading-relaxed text-foreground/70">{demo.description}</p>
                    {'screenNote' in demo && demo.screenNote && (
                      <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-sm font-medium text-amber-800 dark:text-amber-200">
                        <MonitorSmartphone className="size-4 shrink-0" aria-hidden="true" />
                        {demo.screenNote}
                      </p>
                    )}
                    {demo.sites ? (
                      <div className="mt-7 flex flex-wrap gap-2">
                        {demo.sites.map((site) => site.external ? (
                          <a key={site.href} href={site.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800">
                            {site.label} <ExternalLink className="size-4" />
                          </a>
                        ) : (
                          <Link key={site.href} href={site.href} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold transition hover:bg-muted">
                            {site.label} <ArrowUpRight className="size-4" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <Link href={demo.href} className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">
                        Open interactive demo <ArrowUpRight className="size-4" />
                      </Link>
                    )}
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center sm:p-8">
            <div><h2 className="font-semibold">Have a different workflow in mind?</h2><p className="mt-1 text-sm text-foreground/65">Tell us what your business needs to make simpler.</p></div>
            <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 font-semibold text-blue-700 hover:text-blue-800 dark:text-cyan-300">Talk to our team <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
