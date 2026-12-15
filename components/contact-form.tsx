'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, LoaderCircle, Send } from 'lucide-react'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const formData = new FormData(form)
    setStatus('sending')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      })

      if (!response.ok) throw new Error('Could not send your message')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card/80 p-6 shadow-xl shadow-blue-950/5 backdrop-blur-md sm:p-8">
      <h2 className="mb-2 text-2xl font-semibold">Send us a message</h2>
      <p className="mb-6 text-sm text-foreground/65">
        Share a few details and we&apos;ll reply by email.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="absolute -left-[10000px]" aria-hidden="true">
          <label htmlFor="contact-company">Leave this field empty</label>
          <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="text-sm font-medium">Name</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-email" className="text-sm font-medium">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="contact-phone" className="text-sm font-medium">Phone (optional)</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-subject" className="text-sm font-medium">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              required
              className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-message" className="text-sm font-medium">How can we help?</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            className="w-full resize-y rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto"
        >
          {status === 'sending' ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role={status === 'error' ? 'alert' : 'status'} aria-live="polite" className="text-sm text-foreground/70">
          {status === 'sent' && <span className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400"><CheckCircle2 className="h-4 w-4" /> Message sent. We&apos;ll be in touch soon.</span>}
          {status === 'error' && 'We couldn’t send that just now. Please try again, or email us directly.'}
        </p>
      </form>
    </div>
  )
}
