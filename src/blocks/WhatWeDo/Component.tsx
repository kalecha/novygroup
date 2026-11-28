'use client'

import React from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { getSectionTheme, BackgroundColor } from '@/utilities/sectionTheme'
import { getIcon } from '@/utilities/icons'

export type ServiceItem = {
  icon?: string | null
  title: string
  description?: string | null
  href?: string | null
}

export type PillarItem = {
  number?: string | null
  icon?: string | null
  title: string
  tagline?: string | null
  intro?: string | null
  services?: ServiceItem[] | null
  cta?: {
    label?: string | null
    href?: string | null
  } | null
}

export type WhatWeDoBlockProps = {
  backgroundColor?: BackgroundColor | null
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  pillars?: PillarItem[] | null
  disableInnerContainer?: boolean
}

export const WhatWeDoBlock: React.FC<WhatWeDoBlockProps> = ({
  backgroundColor = 'black',
  eyebrow,
  headline,
  subhead,
  pillars,
}) => {
  const theme = getSectionTheme(backgroundColor)
  const activePillars = pillars ?? []
  const reduce = useReducedMotion()

  if (activePillars.length === 0) {
    return null
  }

  // Motion variants — smooth, subtle, staggered. Respects prefers-reduced-motion.
  const headerVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: 'easeOut' as const },
    },
  }

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  }

  return (
    <section className={`relative w-full py-16 md:py-24 ${theme.sectionBg} ${theme.textColor}`}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        {(eyebrow || headline || subhead) && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={headerVariants}
            className="max-w-3xl mb-14 md:mb-20"
          >
            {eyebrow && (
              <p
                className={`text-xs md:text-sm font-semibold uppercase tracking-[0.25em] ${theme.accentColor} mb-4`}
              >
                {eyebrow}
              </p>
            )}
            {headline && (
              <h2
                className={`text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight ${theme.textColor} mb-6 leading-[1.1]`}
              >
                {headline}
              </h2>
            )}
            {subhead && (
              <p className={`text-base md:text-xl ${theme.subtextColor} leading-relaxed`}>
                {subhead}
              </p>
            )}
          </motion.div>
        )}

        {/* 3-Column Pillars Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={gridVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {activePillars.map((pillar, idx) => {
            const numberLabel = pillar.number?.trim() || `0${idx + 1}`
            const PillarIcon = getIcon(pillar.icon)
            const ctaHref = pillar.cta?.href?.trim() || null
            const ctaLabel = pillar.cta?.label?.trim() || null

            return (
              <motion.div
                key={pillar.title || idx}
                variants={cardVariants}
                className={`group relative flex flex-col justify-between rounded-xl ${theme.cardBg} border ${theme.cardBorder} p-7 md:p-9 transition-all duration-300 hover:border-[#E85400]/60 hover:shadow-2xl hover:shadow-[#E85400]/5 overflow-hidden`}
              >
                {/* Big faded number behind the card */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-4 right-2 select-none font-bold leading-none tracking-tighter text-[9rem] md:text-[11rem] opacity-[0.05] group-hover:opacity-[0.08] transition-opacity duration-300"
                >
                  {numberLabel}
                </span>

                {/* Top: Icon + Pillar title */}
                <div className="relative">
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-lg border ${theme.cardBorder} ${
                        theme.isLight ? 'bg-black/[0.04]' : 'bg-white/[0.04]'
                      }`}
                    >
                      {PillarIcon ? (
                        <PillarIcon className="h-5 w-5 text-[#E85400]" strokeWidth={1.75} />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-[#E85400]" />
                      )}
                    </div>
                  </div>

                  <h3
                    className={`text-2xl md:text-3xl font-bold ${theme.textColor} mb-2 tracking-tight`}
                  >
                    {pillar.title}
                  </h3>

                  {pillar.tagline && (
                    <p className={`text-sm font-medium ${theme.amberColor} mb-4 tracking-wide`}>
                      {pillar.tagline}
                    </p>
                  )}

                  {pillar.intro && (
                    <p
                      className={`text-sm ${theme.subtextColor} leading-relaxed mb-8 border-b ${theme.cardBorder} pb-6`}
                    >
                      {pillar.intro}
                    </p>
                  )}

                  {/* Services List */}
                  {pillar.services && pillar.services.length > 0 && (
                    <div className="space-y-3 mb-8">
                      {pillar.services.map((service, sIdx) => {
                        const ServiceIcon = getIcon(service.icon)
                        const rawHref = service.href?.trim()
                        const hasLink = Boolean(rawHref) && rawHref !== '#'
                        const href = hasLink ? (rawHref as string) : undefined

                        const inner = (
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${theme.cardBorder} ${
                                theme.isLight ? 'bg-black/[0.03]' : 'bg-white/[0.03]'
                              }`}
                            >
                              {ServiceIcon ? (
                                <ServiceIcon
                                  className="h-4 w-4 text-[#E85400]"
                                  strokeWidth={1.75}
                                />
                              ) : (
                                <span className="h-1.5 w-1.5 rounded-full bg-[#E85400]" />
                              )}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <span
                                  className={`text-base font-semibold ${theme.textColor} ${
                                    hasLink
                                      ? 'group-hover/item:text-[#E85400] transition-colors'
                                      : ''
                                  }`}
                                >
                                  {service.title}
                                </span>
                                {hasLink && (
                                  <ArrowUpRight
                                    className={`h-4 w-4 shrink-0 ${theme.subtextColor} opacity-60 group-hover/item:opacity-100 group-hover/item:text-[#E85400] group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all`}
                                  />
                                )}
                              </div>
                              {service.description && (
                                <p className={`text-xs ${theme.subtextColor} mt-1 leading-normal`}>
                                  {service.description}
                                </p>
                              )}
                            </div>
                          </div>
                        )

                        const rowClass = `group/item block rounded-lg p-3 -mx-3 transition-colors ${
                          theme.isLight ? 'hover:bg-black/[0.04]' : 'hover:bg-white/[0.04]'
                        }`

                        return hasLink ? (
                          <Link key={service.title || sIdx} href={href!} className={rowClass}>
                            {inner}
                          </Link>
                        ) : (
                          <div key={service.title || sIdx} className={rowClass}>
                            {inner}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* Pillar CTA — only if editors set both label AND href */}
                {ctaHref && ctaLabel && (
                  <div className={`relative pt-6 border-t ${theme.cardBorder}/60 mt-auto`}>
                    <Link
                      href={ctaHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#E85400] hover:text-[#E85400]/80 transition-colors group/link"
                    >
                      <span>{ctaLabel}</span>
                      <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
