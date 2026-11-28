'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  Check,
  Loader2,
  Lock,
  RotateCcw,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react'

type Scores = { speed: number; search: number; trust: number }
type AuditResult = { url: string; scores: Scores; fixes: string[] }
type Phase = 'idle' | 'running' | 'done' | 'error'

const STEPS = [
  'Analyzing mobile speed...',
  'Checking search visibility...',
  'Scanning trust & security signals...',
]

const scoreColor = (n: number) =>
  n >= 90 ? 'text-green-500' : n >= 50 ? 'text-amber-500' : 'text-red-500'

function ScoreRing({ label, value }: { label: string; value: number }) {
  const r = 42
  const c = 2 * Math.PI * r
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          {/* Theme-aware background ring */}
          <circle cx="50" cy="50" r={r} fill="none" strokeWidth="8" className="stroke-border" />
          <motion.circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className={`${scoreColor(value)} stroke-current`}
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - (c * value) / 100 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
        </svg>
        <span
          className={`absolute inset-0 flex items-center justify-center text-3xl font-bold ${scoreColor(value)}`}
        >
          {value}
        </span>
      </div>
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
    </div>
  )
}

export const HomePageHero = () => {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('idle')
  const [url, setUrl] = useState('')
  const [step, setStep] = useState(0)
  const [result, setResult] = useState<AuditResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loadTime, setLoadTime] = useState<number | null>(null)

  const [unlocked, setUnlocked] = useState(false)
  const [lead, setLead] = useState({ name: '', email: '', whatsapp: '', company: '' })
  const [leadBusy, setLeadBusy] = useState(false)
  const [leadError, setLeadError] = useState<string | null>(null)

  useEffect(() => {
    const measure = () => {
      const nav = performance.getEntriesByType('navigation')[0] as
        PerformanceNavigationTiming | undefined
      if (nav && nav.loadEventEnd > 0) setLoadTime(nav.loadEventEnd / 1000)
    }
    if (document.readyState === 'complete') {
      measure()
      return
    }
    const onLoad = () => setTimeout(measure, 0)
    window.addEventListener('load', onLoad, { once: true })
    return () => window.removeEventListener('load', onLoad)
  }, [])

  const fade = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  }

  async function runAudit(e: React.FormEvent) {
    e.preventDefault()
    setPhase('running')
    setStep(0)
    setError(null)
    setUnlocked(false)
    const timer = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 6000)
    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'The audit failed. Try again.')
      setResult(data as AuditResult)
      setPhase('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The audit failed. Try again.')
      setPhase('error')
    } finally {
      clearInterval(timer)
    }
  }

  async function submitLead(e: React.FormEvent) {
    e.preventDefault()
    if (!result) return
    setLeadBusy(true)
    setLeadError(null)
    try {
      const res = await fetch('/api/audit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, url: result.url, scores: result.scores }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Could not send. Try again.')
      setUnlocked(true)
    } catch (err) {
      setLeadError(err instanceof Error ? err.message : 'Could not send. Try again.')
    } finally {
      setLeadBusy(false)
    }
  }

  function reset() {
    setPhase('idle')
    setResult(null)
    setError(null)
    setUnlocked(false)
  }

  const weak = result ? Math.min(...Object.values(result.scores)) < 70 : false

  // REMOVED hardcoded bg-[#0A0A0A] and text-white to allow theme switching
  return (
    <section className="relative w-full overflow-hidden bg-background px-4 py-16 md:py-32 text-center text-foreground">
      {/* Subtle Grid Background - Adapts to light/dark */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.1)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]" />

      <div className="container relative z-10 mx-auto max-w-4xl">
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fade}
          className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#E85400]"
        >
          THE UNFAIR ADVANTAGE
        </motion.p>

        <AnimatePresence mode="wait">
          {(phase === 'idle' || phase === 'error') && (
            <motion.div
              key="ask"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              variants={{ visible: { transition: { staggerChildren: 0.12 } }, hidden: {} }}
            >
              <motion.h1
                variants={fade}
                className="mb-6 text-5xl font-bold tracking-tight md:text-7xl"
              >
                Does your website <br className="hidden md:block" />
                <span className="text-[#E85400]">leak revenue?</span>
              </motion.h1>

              <motion.p
                variants={fade}
                className="mx-auto mb-10 max-w-2xl text-base text-muted-foreground md:text-xl"
              >
                We engineer platforms that load in under 1 second, rank on page one, and convert
                visitors into paying clients. <br className="hidden md:block" />
                <span className="text-foreground font-medium">
                  See exactly where yours is failing in 30 seconds.
                </span>
              </motion.p>

              <motion.form
                variants={fade}
                onSubmit={runAudit}
                className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="audit-url" className="sr-only">
                  Your website address
                </label>
                <input
                  id="audit-url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="yourwebsite.com"
                  // Theme-aware input styling
                  className="h-14 flex-1 rounded-md border border-border bg-background px-4 text-base text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-[#E85400]"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="h-14 bg-[#E85400] px-8 text-base font-bold text-white hover:bg-[#E85400]/90"
                >
                  Run my audit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.form>

              {error && (
                <p role="alert" className="mt-4 text-sm text-red-500">
                  {error}
                </p>
              )}

              <motion.div variants={fade} className="mt-6 flex flex-col items-center gap-3">
                <p className="text-sm text-muted-foreground">
                  Free. No obligation. See your score before you share any details.
                </p>
                {loadTime !== null && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm text-green-600 dark:text-green-400">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    This page loads in {loadTime.toFixed(1)}s. Does yours?
                  </div>
                )}
              </motion.div>

              <motion.div
                variants={fade}
                className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
              >
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#E85400]" /> Mobile Optimized
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#E85400]" /> SEO/AIEO Ready
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#E85400]" /> Secure by Default
                </span>
              </motion.div>
            </motion.div>
          )}

          {phase === 'running' && (
            <motion.div
              key="run"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-xl"
              aria-live="polite"
            >
              <h2 className="mb-8 text-3xl font-bold md:text-4xl">
                Auditing <span className="text-[#E85400]">{url}</span>
              </h2>
              <ul className="space-y-4 text-left">
                {STEPS.map((label, i) => (
                  <li key={label} className="flex items-center gap-3 text-lg">
                    {i < step ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : i === step ? (
                      <Loader2 className="h-5 w-5 animate-spin text-[#E85400]" />
                    ) : (
                      <span className="h-5 w-5 rounded-full border border-border" />
                    )}
                    <span className={i > step ? 'text-muted-foreground' : ''}>{label}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {phase === 'done' && result && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-3xl"
            >
              <h2 className="mb-2 text-3xl font-bold md:text-5xl">Your audit is ready.</h2>
              <p className="mb-10 text-muted-foreground">{result.url}</p>

              <div className="mb-12 grid grid-cols-3 gap-4">
                <ScoreRing label="Speed (mobile)" value={result.scores.speed} />
                <ScoreRing label="Search visibility" value={result.scores.search} />
                <ScoreRing label="Trust and security" value={result.scores.trust} />
              </div>

              {/* Theme-aware card for results */}
              <div className="rounded-xl border border-border bg-card p-6 text-left md:p-8">
                <h3 className="mb-4 text-lg font-semibold flex items-center gap-2">
                  {weak ? (
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                  ) : (
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  )}
                  {weak ? 'Your top revenue leaks' : 'Your next level of growth'}
                </h3>
                <ol
                  className={`mb-6 list-decimal space-y-2 pl-5 text-muted-foreground ${
                    unlocked ? '' : 'select-none blur-sm'
                  }`}
                  aria-hidden={!unlocked}
                >
                  {result.fixes.length > 0 ? (
                    result.fixes.map((f) => <li key={f}>{f}</li>)
                  ) : (
                    <li>No major issues found. Your next gains are in design and brand.</li>
                  )}
                </ol>

                {!unlocked ? (
                  <form onSubmit={submitLead} className="space-y-3">
                    <p className="flex items-center gap-2 text-sm font-medium text-[#E85400]">
                      <Lock className="h-4 w-4" />
                      Unlock your fixes and the full report
                    </p>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        required
                        aria-label="Full name"
                        placeholder="Full name"
                        value={lead.name}
                        onChange={(e) => setLead({ ...lead, name: e.target.value })}
                        className="h-11 rounded-md border border-border bg-background px-3 text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-[#E85400]"
                      />
                      <input
                        required
                        type="email"
                        aria-label="Email"
                        placeholder="Email"
                        value={lead.email}
                        onChange={(e) => setLead({ ...lead, email: e.target.value })}
                        className="h-11 rounded-md border border-border bg-background px-3 text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-[#E85400]"
                      />
                      <input
                        required
                        type="tel"
                        aria-label="WhatsApp number"
                        placeholder="WhatsApp number"
                        value={lead.whatsapp}
                        onChange={(e) => setLead({ ...lead, whatsapp: e.target.value })}
                        className="h-11 rounded-md border border-border bg-background px-3 text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-[#E85400]"
                      />
                    </div>
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={lead.company}
                      onChange={(e) => setLead({ ...lead, company: e.target.value })}
                      className="absolute left-[-9999px] h-0 w-0 opacity-0"
                      name="company"
                    />
                    {leadError && (
                      <p role="alert" className="text-sm text-red-500">
                        {leadError}
                      </p>
                    )}
                    <Button
                      type="submit"
                      disabled={leadBusy}
                      className="h-11 w-full bg-[#E85400] px-6 font-bold text-white hover:bg-[#E85400]/90"
                    >
                      {leadBusy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Unlock my report
                    </Button>
                  </form>
                ) : (
                  <p className="text-sm text-green-600 dark:text-green-400">
                    Report request received. We will send the full breakdown to {lead.email}.
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 w-full bg-[#E85400] px-8 text-base font-bold text-white hover:bg-[#E85400]/90 sm:w-auto"
                >
                  <Link href={`/contact?url=${encodeURIComponent(result.url)}`}>
                    {weak ? 'Fix these leaks with Novyside' : 'Talk to us about the next level'}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={reset}
                  className="h-12 w-full text-muted-foreground hover:text-foreground sm:w-auto"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Audit another site
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
