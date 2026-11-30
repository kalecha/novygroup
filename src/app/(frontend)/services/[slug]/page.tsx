import type { Metadata } from 'next'
import type { Service } from '@/payload-types'
import configPromise from '@payload-config'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code,
  Plus,
  Search,
  TrendingUp,
  Palette,
  Server,
  Wrench,
} from 'lucide-react'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { generateMeta } from '@/utilities/generateMeta'

// Force static generation for blazing-fast page loads (Speed Priority)
export const dynamic = 'force-static'
export const revalidate = 600

type Args = { params: Promise<{ slug?: string }> }

const iconMap = {
  code: Code,
  search: Search,
  trendingUp: TrendingUp,
  palette: Palette,
  server: Server,
  wrench: Wrench,
}

// Pre-build all static paths at build time
export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config: configPromise })
    const results = await payload.find({
      collection: 'services',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: { slug: true },
    })
    return results.docs.map(({ slug }) => ({ slug }))
  } catch (_error) {
    // Fallback gracefully if DB is down during build
    return []
  }
}

// Generate SEO/AIEO Metadata dynamically
export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const service = await queryServiceBySlug({ slug })
  return generateMeta({ doc: service })
}

// Cache the DB query to prevent duplicate calls during rendering
const queryServiceBySlug = cache(async ({ slug }: { slug: string }): Promise<Service | null> => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'services',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: { slug: { equals: slug } },
  })
  return result.docs?.[0] || null
})

// Fetch related case studies that match this service's title
const queryRelatedCaseStudies = cache(async (serviceTitle: string) => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'case-studies',
    limit: 3,
    draft: false,
    overrideAccess: false, // Security: only show public case studies
    where: {
      or: [{ scope: { contains: serviceTitle } }, { deliverables: { contains: serviceTitle } }],
    },
  })
  return result.docs
})

// Reusable UI classes for consistency
const cardHover =
  'transition-all duration-300 hover:-translate-y-1 hover:border-[#E85400]/60 hover:shadow-[0_12px_40px_rgba(232,84,0,0.15)] motion-reduce:transform-none motion-reduce:transition-none'

const eyebrow = 'block text-xs font-bold uppercase tracking-[0.2em] text-[#E85400] mb-4'

const primaryButton =
  'group inline-flex items-center justify-center gap-3 rounded-lg bg-[#E85400] font-bold text-white shadow-[0_0_30px_rgba(232,84,0,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(232,84,0,0.6)]'

export default async function ServicePage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  const service = await queryServiceBySlug({ slug })

  if (!service) return notFound()

  const relatedCaseStudies = await queryRelatedCaseStudies(service.title)
  const Icon = iconMap[service.icon as keyof typeof iconMap] || Code

  const deliverables = service.deliverables ?? []
  const phases = service.process ?? []
  const faqs = service.faqs ?? []
  const processImage =
    service.processImage && typeof service.processImage === 'object' ? service.processImage : null

  return (
    <article className="relative isolate min-h-screen bg-background text-foreground pt-24 pb-24 md:pb-32">
      {draft && <LivePreviewListener />}

      {/* Faint blueprint grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(128,128,128,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.07)_1px,transparent_1px)] bg-[size:40px_40px]"
      />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-[#E85400] transition-colors mb-10"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        {/* ---------------- Hero ---------------- */}
        <header
          className={`mb-24 grid grid-cols-1 gap-12 items-center ${
            deliverables.length > 0 ? 'lg:grid-cols-[1.35fr_1fr]' : ''
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-[#E85400]/20 bg-[#E85400]/10 py-1.5 pl-1.5 pr-5 mb-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E85400] text-white">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#E85400]">
                {service.title}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
              {service.heroHeadline}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
              {service.heroSubhead}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className={`${primaryButton} px-7 py-4`}>
                Book Your Strategy Call
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              {deliverables.length > 0 && (
                <a
                  href="#what-you-get"
                  className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-7 py-4 font-bold transition-all duration-300 hover:scale-105 hover:border-[#E85400] hover:text-[#E85400]"
                >
                  See what you get
                </a>
              )}
            </div>
          </div>

          {deliverables.length > 0 && (
            <aside
              className={`rounded-3xl border border-border bg-background p-6 md:p-8 shadow-xl ${cardHover}`}
            >
              <div className="flex items-center justify-between border-b border-border pb-5 mb-5">
                <p className="text-sm font-bold uppercase tracking-widest">What&apos;s included</p>
                <Icon className="h-6 w-6 text-[#E85400]" />
              </div>
              <ul className="space-y-4">
                {deliverables.map((item, i) => (
                  <li key={item.id ?? i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E85400]" />
                    <span className="text-sm font-medium">{item.title}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </header>

        {/* ---------------- The Problem (Dark Section) ---------------- */}
        {service.problem && (
          <section className="relative isolate mb-24 overflow-hidden rounded-3xl border border-[#2E2E2E] bg-[#0A0A0A] p-8 md:p-16">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"
            />
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 -z-10 h-72 w-72 rounded-full bg-[#E85400]/15 blur-[100px]"
            />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16">
              <div>
                <span className={eyebrow}>The problem</span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-white">
                  The Cost of Ignoring This
                </h2>
              </div>
              <RichText
                data={service.problem}
                enableGutter={false}
                className="prose-invert md:prose-lg mx-0 text-gray-300 prose-a:text-[#E85400] lg:border-l lg:border-[#E85400]/40 lg:pl-10"
              />
            </div>
          </section>
        )}

        {/* ---------------- Deliverables Grid ---------------- */}
        {deliverables.length > 0 && (
          <section id="what-you-get" className="mb-24 scroll-mt-28">
            <span className={eyebrow}>Deliverables</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight">What You Get</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deliverables.map((item, i) => (
                <div
                  key={item.id ?? i}
                  // Odd number of cards stretches across both columns
                  className={`group relative overflow-hidden rounded-xl border border-border bg-background p-8 md:last:odd:col-span-2 ${cardHover}`}
                >
                  <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#E85400] transition-transform duration-500 group-hover:scale-x-100" />
                  <span
                    aria-hidden="true"
                    className="absolute right-6 top-4 text-6xl font-bold text-[#E85400]/10 transition-colors group-hover:text-[#E85400]/25"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <CheckCircle2 className="h-6 w-6 text-[#E85400] mb-6" />
                  <h3 className="text-xl font-bold mb-3 pr-12">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ---------------- Process + Image ---------------- */}
        {phases.length > 0 && (
          <section className="mb-24">
            <span className={eyebrow}>Our process</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight">How We Do It</h2>

            <div
              className={`grid grid-cols-1 gap-12 items-start ${
                processImage ? 'lg:grid-cols-2 lg:gap-16' : 'max-w-3xl'
              }`}
            >
              <ol>
                {phases.map((phase, i) => (
                  <li key={phase.id ?? i} className="group relative flex gap-5 pb-4 last:pb-0">
                    {i < phases.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-6 top-12 bottom-0 w-px bg-border transition-colors group-hover:bg-[#E85400]"
                      />
                    )}
                    <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E85400]/30 bg-background font-bold text-[#E85400] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E85400] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(232,84,0,0.45)]">
                      {i + 1}
                    </span>
                    <div className="flex-1 rounded-xl border border-border bg-background p-6 transition-colors duration-300 group-hover:border-[#E85400]/60">
                      <h3 className="text-lg font-bold mb-2">{phase.phase}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {processImage && (
                // Sticky behavior on desktop while steps scroll
                <div className="relative w-full aspect-[4/3] lg:sticky lg:top-28 overflow-hidden rounded-2xl border border-border shadow-2xl">
                  <Media
                    resource={processImage}
                    fill
                    imgClassName="object-cover"
                    size="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              )}
            </div>
          </section>
        )}

        {/* ---------------- Relevant Case Studies ---------------- */}
        {relatedCaseStudies.length > 0 && (
          <section className="mb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className={eyebrow}>Our work</span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                  See This Service In Action
                </h2>
                <p className="text-muted-foreground">
                  Real projects where we applied this exact solution.
                </p>
              </div>
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#E85400] hover:underline"
              >
                View all work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCaseStudies.map((cs) => (
                <Link
                  key={cs.id}
                  href={`/case-studies/${cs.slug}`}
                  className={`group block overflow-hidden rounded-2xl border border-border bg-background ${cardHover}`}
                >
                  <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                    {cs.heroImage && typeof cs.heroImage === 'object' && (
                      <Media
                        resource={cs.heroImage}
                        fill
                        imgClassName="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        size="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#E85400] mb-2">
                      {cs.client}
                    </p>
                    <h3 className="text-xl font-bold mb-4">{cs.title}</h3>
                    <span className="text-sm font-semibold flex items-center gap-2">
                      View case study
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ---------------- FAQs (Native accordion, no JS) ---------------- */}
        {faqs.length > 0 && (
          <section className="mb-24 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16 items-start">
            <div>
              <span className={eyebrow}>FAQs</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Common Questions</h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <details
                  key={faq.id ?? i}
                  className="group rounded-xl border border-border bg-background transition-colors hover:border-[#E85400]/60 open:border-[#E85400]/60 open:bg-[#E85400]/5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-bold [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus className="h-5 w-5 shrink-0 text-[#E85400] transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* ---------------- CTA ---------------- */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-[#E85400]/30 bg-[#0A0A0A] px-6 py-16 md:px-16 md:py-24 text-center shadow-[0_0_80px_rgba(232,84,0,0.18)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[#E85400]/25 blur-[120px]"
          />

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-6">
            Ready to scale your <span className="text-[#E85400]">digital presence?</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10">
            Book a strategy call and we will show you exactly how to implement{' '}
            {service.title.toLowerCase()} to drive revenue.
          </p>
          <Link href="/contact" className={`${primaryButton} px-10 py-5 text-lg`}>
            Book Your Strategy Call
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </section>
      </div>
    </article>
  )
}
