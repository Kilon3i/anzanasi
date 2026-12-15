import { NextResponse } from 'next/server'
import { CONTACT_EMAIL } from '@/lib/contact'

export const runtime = 'nodejs'

type ContactPayload = {
  name?: unknown
  email?: unknown
  phone?: unknown
  subject?: unknown
  message?: unknown
  company?: unknown
}

const clean = (value: unknown, maxLength: number) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : ''

export async function POST(request: Request) {
  let payload: ContactPayload

  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (!payload || typeof payload !== 'object') {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Quietly accept automated honeypot submissions without sending mail.
  if (clean(payload.company, 200)) {
    return NextResponse.json({ ok: true })
  }

  const name = clean(payload.name, 100)
  const email = clean(payload.email, 254)
  const phone = clean(payload.phone, 50)
  const subject = clean(payload.subject, 150)
  const message = clean(payload.message, 5000)

  if (
    !name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !subject ||
    message.length < 10
  ) {
    return NextResponse.json({ error: 'Please check the form fields and try again.' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from) {
    console.error('Contact email is not configured. Set RESEND_API_KEY and CONTACT_FROM_EMAIL.')
    return NextResponse.json({ error: 'Email is not configured yet.' }, { status: 503 })
  }

  const emailBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    '',
    message,
  ].filter((line): line is string => line !== null).join('\n')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject: `Website enquiry: ${subject}`,
        text: emailBody,
      }),
    })

    if (!response.ok) {
      console.error('Resend rejected contact email:', response.status, await response.text())
      return NextResponse.json({ error: 'We couldn’t send your message. Please try again.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Contact email request failed:', error)
    return NextResponse.json({ error: 'We couldn’t send your message. Please try again.' }, { status: 502 })
  }
}
