// PURPOSE: runs the audit and returns the speed, search and trust scores

import { NextResponse } from 'next/server'
import { z } from 'zod'

export const runtime = 'nodejs'
export const maxDuration = 60

const Body = z.object({ url: z.string().trim().min(3).max(300) })

const PRIVATE_V4 = /^(0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/
const IPV4_LITERAL = /^\d{1,3}(\.\d{1,3}){3}$/

function isPublicHost(host: string) {
  const h = host.toLowerCase()
  if (
    h === 'localhost' ||
    h.endsWith('.localhost') ||
    h.endsWith('.local') ||
    h.endsWith('.internal')
  )
    return false
  if (h.includes(':') || h.startsWith('[')) return false
  if (IPV4_LITERAL.test(h) || PRIVATE_V4.test(h)) return false
  return h.includes('.')
}

function normalizeUrl(input: string): URL | null {
  try {
    const withProto = /^https?:\/\//i.test(input) ? input : `https://${input}`
    const u = new URL(withProto)
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null
    if (u.username || u.password) return null
    if (!isPublicHost(u.hostname)) return null
    return u
  } catch {
    return null
  }
}

// In-memory limiter. On Vercel each instance has its own memory, so this only slows casual abuse.
// Swap for Upstash Redis (@upstash/ratelimit) before you run paid traffic to this page.
const hits = new Map<string, number[]>()
const WINDOW_MS = 60 * 60 * 1000
const MAX_HITS = 3

function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k)
  }
  return false
}

type Audit = {
  score: number | null
  title: string
  details?: { type?: string; overallSavingsMs?: number }
}
type Cat = { score: number | null; auditRefs?: { id: string; weight: number }[] }

const pct = (c?: Cat) => Math.round((c?.score ?? 0) * 100)

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip)) {
    return NextResponse.json(
      { error: 'You have run the maximum audits for this hour. Try again later.' },
      { status: 429 },
    )
  }

  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Enter a valid website address.' }, { status: 400 })
  }
  const target = normalizeUrl(parsed.data.url)
  if (!target) {
    return NextResponse.json({ error: 'Enter a valid public website address.' }, { status: 400 })
  }

  const key = process.env.PSI_API_KEY
  if (!key) {
    return NextResponse.json({ error: 'The audit service is not configured.' }, { status: 500 })
  }

  const qs = new URLSearchParams({ url: target.toString(), strategy: 'mobile', key })
  for (const c of ['performance', 'seo', 'best-practices']) qs.append('category', c)

  try {
    const res = await fetch(
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${qs.toString()}`,
      { signal: AbortSignal.timeout(55_000), cache: 'no-store' },
    )
    if (!res.ok) {
      return NextResponse.json(
        { error: 'We could not audit that site. Check the address and try again.' },
        { status: 502 },
      )
    }
    const json = await res.json()
    const lh = json.lighthouseResult
    const cats = (lh?.categories ?? {}) as Record<string, Cat>
    const audits = (lh?.audits ?? {}) as Record<string, Audit>

    const speedFixes = Object.values(audits)
      .filter((a) => a.details?.type === 'opportunity' && (a.details.overallSavingsMs ?? 0) > 0)
      .sort((a, b) => (b.details?.overallSavingsMs ?? 0) - (a.details?.overallSavingsMs ?? 0))
      .map((a) => a.title)

    const seoFixes = (cats.seo?.auditRefs ?? [])
      .filter((r) => r.weight > 0 && audits[r.id]?.score === 0)
      .map((r) => audits[r.id].title)

    const fixes = [...speedFixes, ...seoFixes].slice(0, 3)

    return NextResponse.json({
      url: target.toString(),
      scores: {
        speed: pct(cats.performance),
        search: pct(cats.seo),
        trust: pct(cats['best-practices']),
      },
      fixes,
    })
  } catch {
    return NextResponse.json(
      { error: 'The audit took too long. Try again in a moment.' },
      { status: 504 },
    )
  }
}
