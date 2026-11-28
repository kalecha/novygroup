import { NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { getPayload } from 'payload'
import config from '@payload-config'

export const runtime = 'nodejs'

const Body = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  whatsapp: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,19}$/, 'Enter a valid WhatsApp number.'),
  company: z.string().max(0).optional(), // honeypot: must stay empty
  url: z.string().trim().url().max(300),
  scores: z.object({
    speed: z.number().min(0).max(100),
    search: z.number().min(0).max(100),
    trust: z.number().min(0).max(100),
  }),
})

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// In-memory limiter. Replace with Upstash Redis before paid traffic.
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000)
  if (recent.length >= 5) return true
  recent.push(now)
  hits.set(ip, recent)
  return false
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Try again later.' }, { status: 429 })
  }

  const raw = await req.json().catch(() => null)

  // Bots fill the honeypot. Return success so they learn nothing.
  if (raw && typeof raw.company === 'string' && raw.company.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const parsed = Body.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Check your details and try again.' },
      { status: 400 },
    )
  }
  const { name, email, whatsapp, url, scores } = parsed.data

  // 1. Save the lead in Payload. This is the step that must succeed.
  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'audit-leads',
      data: {
        name,
        email,
        whatsapp,
        site: url,
        speedScore: scores.speed,
        searchScore: scores.search,
        trustScore: scores.trust,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Could not save. Try again.' }, { status: 502 })
  }

  // 2. Email notification. A bonus. It never fails the request.
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.LEAD_TO_EMAIL
  const from = process.env.LEAD_FROM_EMAIL
  if (apiKey && to && from) {
    try {
      const resend = new Resend(apiKey)
      await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `New audit lead: ${name} (${scores.speed}/${scores.search}/${scores.trust})`,
        html: `
          <h2>New Digital Authority Audit lead</h2>
          <p><strong>Name:</strong> ${esc(name)}</p>
          <p><strong>Email:</strong> ${esc(email)}</p>
          <p><strong>WhatsApp:</strong> ${esc(whatsapp)}</p>
          <p><strong>Site:</strong> ${esc(url)}</p>
          <p><strong>Speed:</strong> ${scores.speed} | <strong>Search:</strong> ${scores.search} | <strong>Trust:</strong> ${scores.trust}</p>
        `,
      })
    } catch {
      // Lead is already saved. Ignore email failure.
    }
  }

  return NextResponse.json({ ok: true })
}
