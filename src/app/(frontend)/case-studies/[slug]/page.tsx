import type { Metadata } from 'next'
import type { CaseStudy } from '@/payload-types'

import configPromise from '@payload-config'
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Monitor } from 'lucide-react'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { Media } from '@/components/Media'
import { generateMeta } from '@/utilities/generateMeta'

export const dynamic = 'force-static'
export const revalidate = 600

type Args = { params: Promise<{ slug?: string }> }

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config: configPromise })
    const results = await payload.find({
      collection: 'case-studies',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: { slug: true },
    })
    return results.docs.map(({ slug }) => ({ slug }))
  } catch (_error) {
    return []
  }
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const caseStudy = await queryCaseStudyBySlug({ slug })
  return generateMeta({ doc: caseStudy })
}

const queryCaseStudyBySlug = cache(
  async ({ slug }: { slug: string }): Promise<CaseStudy | null> => {
    const { isEnabled: draft } = await draftMode()
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({
      collection: 'case-studies',
      draft,
      limit: 1,
      overrideAccess: draft,
      pagination: false,
      where: { slug: { equals: slug } },
    })
    return result.docs?.[0] || null
  },
)

const cardHover =
  'transition-all duration-300 hover:-translate-y-1 hover:border-[#E85400]/60 hover:shadow-[0_12px_40px_rgba(232,84,0,0.15)] motion-reduce:transform-none motion-reduce:transition-none'

const staticCardStyle = 'rounded-xl border border-border bg-background p-6 md:p-8'
const imageSizes = '(max-width: 1152px) 100vw, 1152px'

function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-8 md:mb-10 max-w-2xl">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">{title}</h2>
      {intro && <p className="text-muted-foreground leading-relaxed">{intro}</p>}
    </div>
  )
}

function StaticPointGrid({ points }: { points: NonNullable<CaseStudy['challengePoints']> }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {points.map((point, i) => (
        <div key={point.id ?? i} className={staticCardStyle}>
          <h3 className="text-lg font-bold mb-3">{point.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{point.description}</p>
        </div>
      ))}
    </div>
  )
}

export default async function CaseStudyPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  const caseStudy = await queryCaseStudyBySlug({ slug })

  if (!caseStudy) return notFound()

  const {
    title,
    client,
    projectType,
    overview,
    scope,
    deliverables,
    timeline,
    liveLink,
    industry,
    releaseDate,
    heroImage,
    mobileHeroImage,
    brandingGallery,
    challengePoints,
    solutionPoints,
    highlightBox,
    process: phases,
    results,
  } = caseStudy

  const isBranding = projectType === 'branding'

  const deliverableTags =
    deliverables
      ?.split(',')
      .map((item) => item.trim())
      .filter(Boolean) ?? []

  const hasHighlight = Boolean(highlightBox?.title || highlightBox?.content)

  return (
    <article className="relative isolate min-h-screen bg-background text-foreground pt-24 pb-24 md:pb-32">
      {draft && <LivePreviewListener />}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(128,128,128,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.07)_1px,transparent_1px)] bg-[size:40px_40px]"
      />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-[#E85400] transition-colors mb-10"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Client Work
        </Link>

        {/* ---------------- Header ---------------- */}
        <header className="mb-16 md:mb-20">
          <span className="inline-block bg-[#E85400]/10 text-[#E85400] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-5">
            {client}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-10 max-w-4xl">
            {title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 border-y border-border py-6">
            <div className="space-y-6">
              <dl className="flex flex-wrap gap-x-12 gap-y-4">
                {scope && (
                  <div>
                    <dt className="text-xs font-semibold uppercase text-muted-foreground mb-1">
                      Scope
                    </dt>
                    <dd className="text-sm font-medium">{scope}</dd>
                  </div>
                )}
                {!isBranding && timeline && (
                  <div>
                    <dt className="text-xs font-semibold uppercase text-muted-foreground mb-1">
                      Timeline
                    </dt>
                    <dd className="text-sm font-medium">{timeline}</dd>
                  </div>
                )}
                {isBranding && industry && (
                  <div>
                    <dt className="text-xs font-semibold uppercase text-muted-foreground mb-1">
                      Industry
                    </dt>
                    <dd className="text-sm font-medium">{industry}</dd>
                  </div>
                )}
                {isBranding && releaseDate && (
                  <div>
                    <dt className="text-xs font-semibold uppercase text-muted-foreground mb-1">
                      Release Date
                    </dt>
                    <dd className="text-sm font-medium">{releaseDate}</dd>
                  </div>
                )}
              </dl>

              {deliverableTags.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase text-muted-foreground mb-2">
                    Deliverables
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {deliverableTags.map((tag, i) => (
                      <li
                        key={i}
                        className="rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {!isBranding && liveLink && (
              <div className="md:self-end">
                <p className="text-xs font-semibold uppercase text-muted-foreground mb-2">
                  Live Site
                </p>
                <a
                  href={liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E85400]/40 px-5 py-2.5 text-sm font-semibold text-[#E85400] transition-all duration-300 hover:scale-105 hover:bg-[#E85400] hover:text-white"
                >
                  Visit website <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </header>

        {/* ---------------- Overview + Hero ---------------- */}
        <section className="mb-24">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Project Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
              {overview}
            </p>
          </div>

          <div
            className={`w-full overflow-hidden shadow-2xl transition-shadow duration-500 hover:shadow-[0_20px_60px_rgba(232,84,0,0.18)] ${isBranding ? 'rounded-2xl' : 'rounded-xl border border-[#2E2E2E] bg-[#0A0A0A]'}`}
          >
            {!isBranding && (
              <div className="bg-[#1A1A1A] border-b border-[#2E2E2E] px-4 py-3 flex items-center gap-3">
                <div className="flex gap-1.5 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <div className="mx-auto flex min-w-0 items-center gap-2 bg-[#0A0A0A] px-4 py-1.5 rounded-md text-xs text-gray-400 font-mono">
                  <Monitor className="h-3 w-3 shrink-0" />
                  <span className="truncate">
                    {liveLink?.replace(/^https?:\/\//, '') || client}
                  </span>
                </div>
                <div className="hidden sm:block w-12 shrink-0" />
              </div>
            )}
            <div
              className={`relative w-full ${isBranding ? 'aspect-[16/9]' : 'aspect-[16/10] md:aspect-[16/9]'}`}
            >
              {heroImage && typeof heroImage === 'object' && (
                <Media
                  resource={heroImage}
                  fill
                  imgClassName="object-cover object-top"
                  size={imageSizes}
                  priority
                />
              )}
            </div>
          </div>
        </section>

        {/* ---------------- Challenge ---------------- */}
        {challengePoints && challengePoints.length > 0 && (
          <section className="mb-24">
            <SectionHeading
              title="The Challenge"
              intro={
                isBranding
                  ? 'The perception gap between the business and its audience.'
                  : 'The problems standing between the business and its audience.'
              }
            />
            <StaticPointGrid points={challengePoints} />
          </section>
        )}

        {/* ---------------- Solution ---------------- */}
        {solutionPoints && solutionPoints.length > 0 && (
          <section className="mb-24">
            <SectionHeading
              title="The Solution"
              intro={
                isBranding
                  ? 'The strategy, identity, and visual language we developed.'
                  : 'What we designed and built to solve those problems.'
              }
            />
            <StaticPointGrid points={solutionPoints} />
          </section>
        )}

        {/* ---------------- CONDITIONAL: Branding Gallery OR Mobile Mockup ---------------- */}
        {isBranding && brandingGallery && brandingGallery.length > 0 ? (
          <section className="mb-24">
            <SectionHeading
              title="Brand Application"
              intro="See how the new identity translates across physical and digital touchpoints."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {brandingGallery.map((item, i) => {
                // Creates a masonry/editorial feel by making the first image span full width
                const isFirst = i === 0
                return (
                  <div
                    key={item.id ?? i}
                    className={`relative w-full overflow-hidden rounded-2xl bg-muted border border-border group ${isFirst ? 'md:col-span-2 aspect-[16/9] md:aspect-[21/9]' : 'aspect-[4/3]'}`}
                  >
                    {item.image && typeof item.image === 'object' && (
                      <Media
                        resource={item.image}
                        fill
                        imgClassName="object-cover transition-transform duration-700 group-hover:scale-105"
                        size={imageSizes}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        ) : (
          !isBranding &&
          mobileHeroImage &&
          typeof mobileHeroImage === 'object' && (
            <section className="group relative isolate mb-24 overflow-hidden rounded-3xl border border-[#2E2E2E] bg-[#0A0A0A] px-4 py-10 md:px-10 md:py-16">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -z-10 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E85400]/15 blur-[100px] transition-colors duration-500 group-hover:bg-[#E85400]/25"
              />
              <div className="mb-10 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  Mobile-First Experience
                </h2>
                <p className="text-gray-400 max-w-xl mx-auto">
                  Built for speed and usability on the devices people actually use.
                </p>
              </div>
              <div className="flex justify-center transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transform-none">
                <Media
                  resource={mobileHeroImage}
                  imgClassName="mx-auto h-auto w-auto max-w-full max-h-[900px] rounded-xl"
                  size={imageSizes}
                />
              </div>
            </section>
          )
        )}

        {/* ---------------- Highlight ---------------- */}
        {hasHighlight && (
          <section className="mb-24 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              {highlightBox?.eyebrow && (
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#E85400] mb-4">
                  {highlightBox.eyebrow}
                </span>
              )}
              {highlightBox?.title && (
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
                  {highlightBox.title}
                </h2>
              )}
            </div>
            {highlightBox?.content && (
              <div
                className={`rounded-2xl border border-[#E85400]/20 border-l-4 border-l-[#E85400] bg-[#E85400]/5 p-6 md:p-8 ${cardHover}`}
              >
                <span className="block text-xs font-bold uppercase tracking-widest text-[#E85400] mb-3">
                  Key Idea
                </span>
                <p className="text-lg leading-relaxed whitespace-pre-line">
                  {highlightBox.content}
                </p>
              </div>
            )}
          </section>
        )}

        {/* ---------------- Process timeline ---------------- */}
        {phases && phases.length > 0 && (
          <section className="mb-24">
            <SectionHeading
              title="The Process"
              intro={
                isBranding
                  ? 'From brand discovery to the final visual rollout.'
                  : 'From discovery through to launch and optimisation.'
              }
            />

            <ol
              className={`grid grid-cols-1 gap-y-10 ${phases.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}
            >
              {phases.map((phase, i) => (
                <li
                  key={phase.id ?? i}
                  className="group relative flex gap-4 md:flex-col md:items-center md:gap-5 md:px-3 md:text-center"
                >
                  {i < phases.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-6 top-12 -bottom-10 w-px bg-border transition-colors group-hover:bg-[#E85400] md:left-1/2 md:top-6 md:bottom-auto md:h-px md:w-full"
                    />
                  )}

                  <span className="relative z-10 h-12 w-12 shrink-0 rounded-full bg-background">
                    <span className="flex h-full w-full items-center justify-center rounded-full border border-[#E85400]/30 bg-[#E85400]/10 font-bold text-[#E85400] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E85400] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(232,84,0,0.45)]">
                      {i + 1}
                    </span>
                  </span>

                  <div className="min-w-0 flex-1 pt-2.5 md:w-full md:pt-0">
                    <h3 className="text-lg font-bold mb-4">{phase.title}</h3>
                    <ul className="flex flex-wrap gap-2 md:flex-col md:items-stretch">
                      {phase.steps?.map((item, j) => (
                        <li
                          key={item.id ?? j}
                          className="rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85400]/60 hover:text-[#E85400]"
                        >
                          {item.step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ---------------- Results ---------------- */}
        {results && results.length > 0 && (
          <section className="mb-24">
            <SectionHeading title="Results & Impact" />
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-3xl bg-[#1C1C1C] p-4 md:p-8 text-white shadow-xl">
              {results.map((item, i) => (
                <li
                  key={item.id ?? i}
                  className="flex items-start gap-4 rounded-xl border border-[#2E2E2E] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E85400]/60 motion-reduce:transform-none"
                >
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-[#E85400]" />
                  <span className="font-medium leading-relaxed">{item.result}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ---------------- CTA ---------------- */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-[#E85400]/30 bg-[#0A0A0A] px-6 py-16 md:px-16 md:py-24 text-center shadow-[0_0_80px_rgba(232,84,0,0.18)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[#E85400]/25 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-80 w-80 rounded-full bg-[#E85400]/10 blur-[120px]"
          />

          <span className="inline-block px-3 py-1 rounded-full bg-[#E85400]/10 text-[#E85400] text-xs font-bold uppercase tracking-wider mb-6">
            Ready to transform?
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
            Let&apos;s engineer your <br className="hidden md:block" />
            <span className="text-[#E85400]">next unfair advantage.</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10">
            Book a strategy call and we will show you exactly how to turn your website into a
            revenue-generating asset.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#E85400] px-10 py-5 text-lg font-bold text-white shadow-[0_0_30px_rgba(232,84,0,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(232,84,0,0.6)]"
          >
            Start Your Project
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </section>
      </div>
    </article>
  )
}
