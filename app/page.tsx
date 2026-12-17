import React from 'react'
import { Header } from '@/components/header'
import { ServiceCard } from '@/components/service-card'
import { ProjectCard } from '@/components/project-card'
import { Footer } from '@/components/footer'
import { ScrollButton } from '@/components/scroll-button'
import { MeshBackground } from '@/components/mesh-background'
import { CursorGlow } from '@/components/cursor-glow'
import { SmoothScroll } from '@/components/smooth-scroll'
import { TiltCard } from '@/components/tilt-card'
import { Reveal } from '@/components/reveal'
import { BusinessJourney } from '@/components/business-journey'
import { AboutStoreGlobe } from '@/components/about-store-globe'
import { Globe, Zap, Smartphone, ArrowRight, Compass } from 'lucide-react'
import { getAllProjects } from '@/lib/projects'
import Link from 'next/link'
import { ContactForm } from '@/components/contact-form'
import { getWhatsAppUrl } from '@/lib/contact'
import { MapAboutLayoutGroup } from '@/components/map-about-layout-group'
import { AboutHandoffMarker } from '@/components/about-handoff-marker'

export default function Home() {
  const whatsappUrl = getWhatsAppUrl("Hello Anzanasi, I'd like to discuss a project.")

  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-background text-foreground overflow-x-clip selection:bg-blue-500/30 selection:text-blue-200">
        <CursorGlow />
        <MeshBackground />
        <Header />

        {/* Hero Section adding this for tests*/}
        <section id="hero" className="relative min-h-[90vh] flex items-center justify-center px-4 py-20 overflow-hidden">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <Reveal>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Take your business{' '}
                <span className="bg-gradient-to-r from-blue-700 via-cyan-700 to-teal-700 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-cyan-400">
                  online & make more sales.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="text-xl md:text-2xl text-foreground/70 mb-8 leading-relaxed max-w-2xl mx-auto">
                We help growing Kenyan businesses get more customers and increase revenue without needing large marketing teams.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <ScrollButton
                  sectionId="contact"
                  className="bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-transform text-white px-8 py-6 text-lg flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  Start Your Project
                  <ArrowRight className="w-5 h-5" />
                </ScrollButton>
                <ScrollButton
                  sectionId="demos"
                  variant="outline"
                  className="border-foreground/20 hover:border-blue-500 hover:bg-blue-500/5 hover:scale-[1.02] active:scale-[0.98] transition-all px-8 py-6 text-lg"
                >
                  See Our Work
                </ScrollButton>
              </div>
            </Reveal>
          </div>
        </section>

        <MapAboutLayoutGroup>
          <BusinessJourney />

          {/* About Section */}
          <section id="about" className="relative isolate overflow-hidden px-4 py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-full opacity-45 md:block md:w-[68%] md:opacity-75"
              style={{
                maskImage: 'linear-gradient(to right, transparent 0%, black 34%, black 100%)',
              }}
            >
              <AboutStoreGlobe />
            </div>

            <div className="relative z-10 mx-auto max-w-4xl">
              <Reveal>
                <div className="mb-12">
                  <h2 className="mb-4 text-4xl font-bold text-balance md:text-5xl">About Anzanasi</h2>
                  <AboutHandoffMarker />
                </div>
              </Reveal>

              <div className="grid items-center gap-12 md:grid-cols-2">
                <Reveal delay={0.1}>
                  <p className="mb-6 text-lg leading-relaxed text-foreground/80">
                    Anzanasi is a software solutions company with a clear goal: help businesses grow through thoughtful digital products. We turn business ideas into software that reaches more customers and opens new opportunities.
                  </p>
                  <p className="leading-relaxed text-foreground/80">
                    Every project we take on is treated with the same care and attention to detail. We believe that great software is built on a foundation of deep understanding—understanding your business, your customers, and your goals.
                  </p>
                </Reveal>
              </div>

            </div>
          </section>
        </MapAboutLayoutGroup>

        {/* Services Section */}
        <section id="services" className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">What We Build</h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full" />
              </div>
            </Reveal>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Reveal delay={0.1}>
                <TiltCard className="h-full">
                  <ServiceCard
                    icon={Globe}
                    title="Websites"
                    description="Beautiful, responsive websites that represent your brand and engage your customers. From corporate sites to e-commerce platforms, we build web presences that convert."
                    accent="blue"
                  />
                </TiltCard>
              </Reveal>
              <Reveal delay={0.2}>
                <TiltCard className="h-full">
                  <ServiceCard
                    icon={Zap}
                    title="Web Applications"
                    description="Feature-rich web apps built with modern technologies. Scalable, secure, and optimized for performance, designed to power your business operations."
                    accent="green"
                  />
                </TiltCard>
              </Reveal>
              <Reveal delay={0.3}>
                <TiltCard className="h-full">
                  <ServiceCard
                    icon={Smartphone}
                    title="Mobile Applications"
                    description="Native and cross-platform mobile apps for iOS and Android. User-friendly applications that extend your business reach to your customers' pockets."
                    accent="orange"
                  />
                </TiltCard>
              </Reveal>
              <Reveal delay={0.4}>
                <TiltCard className="h-full">
                  <ServiceCard
                    icon={Compass}
                    title="Digital Business Consultancy"
                    description="Practical guidance to choose the right digital tools, sharpen your online presence, and turn business goals into a clear technology roadmap."
                    accent="rose"
                  />
                </TiltCard>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Interactive Demos Section */}
        <section id="demos" className="border-y border-border/50 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/10 px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-300">Try it yourself</p>
                  <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Explore our demos</h2>
                  <p className="mt-3 max-w-2xl text-lg text-foreground/70">Click through interactive examples of the digital tools we build for growing businesses.</p>
                </div>
                <Link href="/demos" className="inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:gap-3 dark:text-cyan-300">View all demos <ArrowRight className="size-4" /></Link>
              </div>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <article className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl sm:p-9">
                <div className="absolute -right-8 -top-8 size-48 rounded-full bg-emerald-500/10 blur-2xl transition group-hover:bg-emerald-500/20" />
                <p className="relative text-sm font-semibold text-emerald-700 dark:text-emerald-300">ECOMMERCE PLATFORMS</p>
                <h3 className="relative mt-3 text-2xl font-bold">Two live online stores.</h3>
                <p className="relative mt-2 max-w-md text-foreground/70">Explore the KejaFit and Classic Auto Spares shopping experiences.</p>
                <div className="relative mt-7 flex flex-wrap gap-2">
                  <a href="https://kejafit.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white">KejaFit <ArrowRight className="size-4" /></a>
                  <a href="https://classicautospares.co.ke" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold">Classic Auto Spares <ArrowRight className="size-4" /></a>
                </div>
              </article>
              <Link href="/demos/pos" className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl sm:p-9">
                <div className="absolute -right-8 -top-8 size-48 rounded-full bg-blue-500/10 blur-2xl transition group-hover:bg-blue-500/20" />
                <p className="relative text-sm font-semibold text-blue-700 dark:text-blue-300">RESTAURANT POS (Point of Sale)</p>
                <h3 className="relative mt-3 text-2xl font-bold">Keep service moving.</h3>
                <p className="relative mt-2 max-w-md text-foreground/70">Explore the working restaurant workspace for orders, kitchen tickets, menu, reports and settings.</p>
                <span className="relative mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white">Open POS demo <ArrowRight className="size-4" /></span>
              </Link>
              <Link href="/demos/dashboard" className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl sm:p-9">
                <div className="absolute -right-8 -top-8 size-48 rounded-full bg-amber-500/10 blur-2xl transition group-hover:bg-amber-500/20" />
                <p className="relative text-sm font-semibold text-amber-700 dark:text-amber-300">BUSINESS DASHBOARD</p>
                <h3 className="relative mt-3 text-2xl font-bold">Read your business at a glance.</h3>
                <p className="relative mt-2 max-w-md text-foreground/70">Explore revenue trends, sales activity, inventory health and report exports using sample data.</p>
                <span className="relative mt-7 inline-flex items-center gap-2 rounded-xl bg-amber-700 px-4 py-2.5 text-sm font-semibold text-white">Open dashboard demo <ArrowRight className="size-4" /></span>
              </Link>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4 bg-card/40 backdrop-blur-sm border-t border-border/40">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Featured Projects</h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full" />
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {getAllProjects().map((proj, idx) => (
                <Reveal key={proj.id} delay={(idx % 2) * 0.15}>
                  <TiltCard className="h-full">
                    <ProjectCard {...proj} />
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <h2 className="mb-3 text-4xl font-bold">Ready to Build Something Great?</h2>
                  <p className="max-w-2xl text-lg text-foreground/70">
                    Tell us about your project, or start a direct WhatsApp conversation.
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg border border-[#25D366]/50 px-5 py-3 font-semibold text-foreground transition-colors hover:bg-[#25D366]/10"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <ContactForm />
              <p className="mt-4 text-center text-sm text-foreground/60">
                Or visit our <Link href="/contact" className="text-blue-600 underline-offset-4 hover:underline dark:text-cyan-300">Contact Us page</Link> for all contact details.
              </p>
            </Reveal>
          </div>
        </section>

        <Footer />
      </main>
    </SmoothScroll>
  )
}
