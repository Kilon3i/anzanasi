import type { Metadata } from 'next'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { CursorGlow } from '@/components/cursor-glow'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { MeshBackground } from '@/components/mesh-background'
import { CONTACT_EMAIL, CONTACT_PHONE, getWhatsAppUrl } from '@/lib/contact'

export const metadata: Metadata = {
  title: 'Contact Us | Anzanasi',
  description: 'Get in touch with Anzanasi about your next website, application, or digital business project.',
}

export default function ContactPage() {
  const whatsappUrl = getWhatsAppUrl("Hello Anzanasi, I'd like to discuss a project.")

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <CursorGlow />
      <MeshBackground />
      <Header />

      <section className="relative z-10 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-300">
              Contact Anzanasi
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s talk about what you&apos;re building.
            </h1>
            <p className="text-lg leading-relaxed text-foreground/70">
              Tell us about your goals and we&apos;ll get back to you. Prefer a quick conversation? Reach us directly.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <aside className="space-y-4 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-md sm:p-8">
              <h2 className="mb-5 text-xl font-semibold">Contact details</h2>
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-foreground/5"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                <span>
                  <span className="block font-medium">Call us</span>
                  <span className="text-sm text-foreground/65">{CONTACT_PHONE}</span>
                </span>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-foreground/5"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                <span>
                  <span className="block font-medium">Email us</span>
                  <span className="text-sm text-foreground/65">{CONTACT_EMAIL}</span>
                </span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-foreground/5"
              >
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]" />
                <span>
                  <span className="block font-medium">Chat on WhatsApp</span>
                  <span className="text-sm text-foreground/65">Start a direct conversation</span>
                </span>
              </a>
              <p className="px-3 pt-2 text-sm text-foreground/55">
                We aim to respond to enquiries within one business day.
              </p>
            </aside>

            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
